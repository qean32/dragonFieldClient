package client

import (
	"context"
	"sync"

	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/metadata"
)

func Dial(addr string) (*grpc.ClientConn, error) {
	return grpc.NewClient(addr,
		grpc.WithTransportCredentials(insecure.NewCredentials()),
	)
}

func WithAuth(ctx context.Context, token string) context.Context {
	if token == "" {
		return ctx
	}
	return metadata.AppendToOutgoingContext(ctx, "authorization", "Bearer "+token)
}

type AuthState struct {
	mu           sync.RWMutex
	accessToken  string
	refreshToken string
}

func NewAuthState() *AuthState { return &AuthState{} }

func (a *AuthState) Set(access, refresh string) {
	a.mu.Lock()
	a.accessToken, a.refreshToken = access, refresh
	a.mu.Unlock()
}
func (a *AuthState) Access() string  { a.mu.RLock(); defer a.mu.RUnlock(); return a.accessToken }
func (a *AuthState) Refresh() string { a.mu.RLock(); defer a.mu.RUnlock(); return a.refreshToken }
func (a *AuthState) Clear()          { a.Set("", "") }
