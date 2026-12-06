package client

import (
	"context"
	"dragonfieldclient/gen/api/auth"

	"google.golang.org/grpc"
)

type AuthClient struct {
	cc auth.UserServiceClient
}

func NewAuthClient(conn *grpc.ClientConn) *AuthClient {
	return &AuthClient{cc: auth.NewUserServiceClient(conn)}
}

func (c *AuthClient) Registration(ctx context.Context, name, email, password string) (*auth.AuthResponse, error) {
	return c.cc.Registration(ctx, &auth.RegistrationRequest{
		Name: name, Email: email, Password: password,
	})
}

func (c *AuthClient) Auth(ctx context.Context, email, password string) (*auth.AuthResponse, error) {
	return c.cc.Auth(ctx, &auth.AuthRequest{Email: email, Password: password})
}

func (c *AuthClient) Refresh(ctx context.Context, refreshToken string) (*auth.AuthResponse, error) {
	return c.cc.Refresh(ctx, &auth.RefreshRequest{RefreshToken: refreshToken})
}

func (c *AuthClient) ResetPassword(ctx context.Context, email string) error {
	_, err := c.cc.ResetPassword(ctx, &auth.ResetPasswordRequest{Email: email})
	return err
}

func (c *AuthClient) ChangePassword(ctx context.Context, token, password string) error {
	_, err := c.cc.ChangePassword(WithAuth(ctx, token), &auth.ChangePasswordRequest{
		Password: password,
	})
	return err
}

func (c *AuthClient) Logout(ctx context.Context, refreshToken string) error {
	_, err := c.cc.Logout(ctx, &auth.LogoutRequest{RefreshToken: refreshToken})
	return err
}
