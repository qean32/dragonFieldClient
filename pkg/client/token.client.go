package client

import "sync"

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
func (a *AuthState) Clear() {
	a.Set("", "")
}
