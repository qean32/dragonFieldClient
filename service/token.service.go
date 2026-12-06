package service

import (
	"errors"
	"fmt"

	"github.com/zalando/go-keyring"
)

var (
	ErrTokenNotFound = errors.New("tokens not found")
	ErrAccessEmpty   = errors.New("access token is empty")
)

type TokenStorage interface {
	Save(accessToken, refreshToken string) error
	Load() (accessToken, refreshToken string, err error)
	Delete() error
}

type TokenService struct {
	storage TokenStorage
}

func NewTokenService() *TokenService {
	return &TokenService{storage: newPlatformStorage()}
}

func NewTokenServiceWithStorage(s TokenStorage) *TokenService {
	return &TokenService{storage: s}
}

func (s *TokenService) Save(accessToken, refreshToken string) error {
	if accessToken == "" {
		return ErrAccessEmpty
	}
	if err := s.storage.Save(accessToken, refreshToken); err != nil {
		return fmt.Errorf("save tokens: %w", err)
	}
	return nil
}

func (s *TokenService) Load() (string, string, error) {
	access, refresh, err := s.storage.Load()
	if err != nil {
		return "", "", err
	}
	if access == "" {
		return "", "", ErrTokenNotFound
	}
	return access, refresh, nil
}

func (s *TokenService) LoadAccess() (string, error) {
	access, _, err := s.Load()
	if err != nil {
		return "", err
	}
	return access, nil
}

func (s *TokenService) LoadRefresh() (string, error) {
	_, refresh, err := s.Load()
	if err != nil {
		return "", err
	}
	if refresh == "" {
		return "", ErrTokenNotFound
	}
	return refresh, nil
}

func (s *TokenService) Delete() error {
	if err := s.storage.Delete(); err != nil {
		return fmt.Errorf("delete tokens: %w", err)
	}
	return nil
}

// --- keyringStorage ---

const (
	keyringService = "my-wails-app"
	keyAccess      = "access_token"
	keyRefresh     = "refresh_token"
)

type keyringStorage struct{}

func newPlatformStorage() TokenStorage { return &keyringStorage{} }

func (k *keyringStorage) Save(accessToken, refreshToken string) error {
	if refreshToken != "" {
		if err := keyring.Set(keyringService, keyRefresh, refreshToken); err != nil {
			return fmt.Errorf("save refresh token: %w", err)
		}
	} else {
		_ = keyring.Delete(keyringService, keyRefresh)
	}
	if err := keyring.Set(keyringService, keyAccess, accessToken); err != nil {
		return fmt.Errorf("save access token: %w", err)
	}
	return nil
}

func (k *keyringStorage) Load() (string, string, error) {
	access, err := keyring.Get(keyringService, keyAccess)
	if err != nil {
		if errors.Is(err, keyring.ErrNotFound) {
			return "", "", ErrTokenNotFound
		}
		return "", "", fmt.Errorf("load access token: %w", err)
	}
	refresh, err := keyring.Get(keyringService, keyRefresh)
	if err != nil && !errors.Is(err, keyring.ErrNotFound) {
		return "", "", fmt.Errorf("load refresh token: %w", err)
	}
	return access, refresh, nil
}

func (k *keyringStorage) Delete() error {
	var errs []error
	if err := keyring.Delete(keyringService, keyAccess); err != nil && !errors.Is(err, keyring.ErrNotFound) {
		errs = append(errs, fmt.Errorf("delete access token: %w", err))
	}
	if err := keyring.Delete(keyringService, keyRefresh); err != nil && !errors.Is(err, keyring.ErrNotFound) {
		errs = append(errs, fmt.Errorf("delete refresh token: %w", err))
	}
	return errors.Join(errs...)
}
