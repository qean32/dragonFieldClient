package service

import (
	"dragonfieldclient/pkg/storage"
	"errors"
	"fmt"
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
	return &TokenService{storage: storage.NewPlatformStorage()}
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
