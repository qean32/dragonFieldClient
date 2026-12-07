package service

import (
	"context"
	"fmt"

	"google.golang.org/grpc"

	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/model"
)

type AuthService struct {
	client *client.AuthClient
	tokens *TokenService
}

type AuthResult struct {
	AccessToken  string     `json:"accessToken"`
	RefreshToken string     `json:"refreshToken"`
	User         model.User `json:"user"`
}

func NewAuthService(conn *grpc.ClientConn, tokens *TokenService) *AuthService {
	return &AuthService{client: client.NewAuthClient(conn), tokens: tokens}
}

// saveTokens — единая точка сохранения пары токенов после успешной аутентификации.
func (s *AuthService) saveTokens(access, refresh string) error {
	if err := s.tokens.Save(access, refresh); err != nil {
		return fmt.Errorf("save tokens: %w", err)
	}
	return nil
}

func (s *AuthService) Registration(name, email, password string) (AuthResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Registration(ctx, name, email, password)
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	if err := s.saveTokens(res.GetAccessToken(), res.GetRefreshToken()); err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	return AuthResult{
		AccessToken:  res.GetAccessToken(),
		RefreshToken: res.GetRefreshToken(),
		User:         userToModel(res.GetUser()),
	}, nil
}

func (s *AuthService) Auth(email, password string) (AuthResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Auth(ctx, email, password)
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	if err := s.saveTokens(res.GetAccessToken(), res.GetRefreshToken()); err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	return AuthResult{
		AccessToken:  res.GetAccessToken(),
		RefreshToken: res.GetRefreshToken(),
		User:         userToModel(res.GetUser()),
	}, nil
}

func (s *AuthService) Refresh() (AuthResult, error) {
	refresh, err := s.tokens.LoadRefresh()
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Refresh(ctx, refresh)
	if err != nil {
		// refresh невалиден — чистим хранилище, чтобы не зациклиться на битом токене
		_ = s.tokens.Delete()
		return AuthResult{}, toErrDTO(err)
	}
	if err := s.saveTokens(res.GetAccessToken(), res.GetRefreshToken()); err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	return AuthResult{
		AccessToken:  res.GetAccessToken(),
		RefreshToken: res.GetRefreshToken(),
		User:         userToModel(res.GetUser()),
	}, nil
}

func (s *AuthService) Logout() error {
	refresh, err := s.tokens.LoadRefresh()
	if err != nil {
		// refresh уже нет — всё равно чистим и выходим без ошибки
		_ = s.tokens.Delete()
		return toErrDTO(err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	err = s.client.Logout(ctx, refresh)
	// чистим локально в любом случае: даже если сервер не ответил, локальный logout должен произойти
	if delErr := s.tokens.Delete(); delErr != nil {
		return toErrDTO(fmt.Errorf("logout: %v; delete tokens: %w", err, delErr))
	}
	return toErrDTO(err)
}

func (s *AuthService) ResetPassword(email string) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ResetPassword(ctx, email))
}

func (s *AuthService) ChangePassword(newPassword string) error {
	access, err := s.tokens.LoadAccess()
	if err != nil {
		return toErrDTO(err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ChangePassword(ctx, access, newPassword))
}
