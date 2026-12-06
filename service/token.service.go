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

// TokenStorage — низкоуровневое хранилище (реализация зависит от платформы).
type TokenStorage interface {
	Save(accessToken, refreshToken string) error
	Load() (accessToken, refreshToken string, err error)
	Delete() error
}

// TokenService — высокоуровневый сервис над TokenStorage.
type TokenService struct {
	storage TokenStorage
}

func NewTokenService() *TokenService {
	return &TokenService{storage: newPlatformStorage()}
}

// NewTokenServiceWithStorage — для тестов и кастомных хранилищ.
func NewTokenServiceWithStorage(s TokenStorage) *TokenService {
	return &TokenService{storage: s}
}

// Save сохраняет оба токена.
func (s *TokenService) Save(accessToken, refreshToken string) error {
	if accessToken == "" {
		return ErrAccessEmpty
	}
	if err := s.storage.Save(accessToken, refreshToken); err != nil {
		return fmt.Errorf("save tokens: %w", err)
	}
	return nil
}

// Load возвращает оба токена. Если access отсутствует — ErrTokenNotFound.
func (s *TokenService) Load() (accessToken, refreshToken string, err error) {
	accessToken, refreshToken, err = s.storage.Load()
	if err != nil {
		return "", "", err
	}
	if accessToken == "" {
		return "", "", ErrTokenNotFound
	}
	return accessToken, refreshToken, nil
}

// LoadAccess возвращает только access token.
func (s *TokenService) LoadAccess() (string, error) {
	access, _, err := s.Load()
	return access, err
}

// LoadRefresh возвращает только refresh token.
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

// Delete удаляет оба токена (выход из системы).
func (s *TokenService) Delete() error {
	if err := s.storage.Delete(); err != nil {
		return fmt.Errorf("delete tokens: %w", err)
	}
	return nil
}

const (
	keyringService = "my-wails-app"
	keyAccess      = "access_token"
	keyRefresh     = "refresh_token"
)

type keyringStorage struct{}

func newPlatformStorage() TokenStorage { return &keyringStorage{} }

func (k *keyringStorage) Save(accessToken, refreshToken string) error {
	if err := keyring.Set(keyringService, keyAccess, accessToken); err != nil {
		return fmt.Errorf("save access token: %w", err)
	}
	if refreshToken != "" {
		if err := keyring.Set(keyringService, keyRefresh, refreshToken); err != nil {
			return fmt.Errorf("save refresh token: %w", err)
		}
	} else {
		// если refresh пустой — удаляем старый, чтобы не осталось «висящего» токена
		_ = keyring.Delete(keyringService, keyRefresh)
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
