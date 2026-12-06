package service

import (
	"context"

	"google.golang.org/grpc"

	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/model"
)

type AuthService struct {
	client     *client.AuthClient
	auth       *client.AuthState
	userClient *client.UserClient
	user       *client.AuthState
}

type AuthResult struct {
	AccessToken  string     `json:"accessToken"`
	RefreshToken string     `json:"refreshToken"`
	User         model.User `json:"user"`
}

func NewAuthService(conn *grpc.ClientConn, auth *client.AuthState) *AuthService {
	return &AuthService{client: client.NewAuthClient(conn), auth: auth}
}

func (s *AuthService) Registration(name, email, password string) (AuthResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.Registration(ctx, name, email, password)
	if err != nil {
		return AuthResult{}, toErrDTO(err)
	}
	s.auth.Set(res.GetAccessToken(), res.GetRefreshToken())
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
	s.auth.Set(res.GetAccessToken(), res.GetRefreshToken())
	return AuthResult{
		AccessToken:  res.GetAccessToken(),
		RefreshToken: res.GetRefreshToken(),
		User:         userToModel(res.GetUser()),
	}, nil
}

func (s *AuthService) Refresh() (AuthResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.Refresh(ctx, s.auth.Refresh())
	if err != nil {
		s.auth.Clear()
		return AuthResult{}, toErrDTO(err)
	}
	s.auth.Set(res.GetAccessToken(), res.GetRefreshToken())
	return AuthResult{
		AccessToken:  res.GetAccessToken(),
		RefreshToken: res.GetRefreshToken(),
		User:         userToModel(res.GetUser()),
	}, nil
}

func (s *AuthService) Logout() error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	err := s.client.Logout(ctx, s.auth.Refresh())
	s.auth.Clear()
	return toErrDTO(err)
}

func (s *AuthService) ResetPassword(email string) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ResetPassword(ctx, email))
}

func (s *AuthService) ChangePassword(newPassword string) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ChangePassword(ctx, s.auth.Access(), newPassword))
}
