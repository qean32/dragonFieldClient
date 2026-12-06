package storage

import (
	"errors"
	"fmt"

	"github.com/zalando/go-keyring"
)

const (
	keyringService = "my-wails-app"
	keyAccess      = "access_token"
	keyRefresh     = "refresh_token"
)

type TokenStorage interface {
	Save(accessToken, refreshToken string) error
	Load() (accessToken, refreshToken string, err error)
	Delete() error
}

type TokenService struct {
	storage TokenStorage
}

type keyringStorage struct{}

func NewPlatformStorage() TokenStorage { return &keyringStorage{} }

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
			return "", "", fmt.Errorf("no access token: %w", err)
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
