package client

import (
	"context"
	"dragonfieldclient/gen/api/category"

	"google.golang.org/grpc"
)

type CategoryClient struct {
	cc category.CategoryServiceClient
}

func NewCategoryClient(conn *grpc.ClientConn) *CategoryClient {
	return &CategoryClient{cc: category.NewCategoryServiceClient(conn)}
}

func (c *CategoryClient) CreateCategory(ctx context.Context, token, name string) (*category.Category, error) {
	return c.cc.CreateCategory(WithAuth(ctx, token), &category.CreateCategoryRequest{Name: name})
}

func (c *CategoryClient) GetCategories(ctx context.Context, token string, req *category.GetCategoriesRequest) (*category.GetCategoriesResponse, error) {
	return c.cc.GetCategories(WithAuth(ctx, token), req)
}

func (c *CategoryClient) DeleteCategory(ctx context.Context, token string, id int32) error {
	_, err := c.cc.DeleteCategory(WithAuth(ctx, token), &category.DeleteCategoryRequest{Id: id})
	return err
}

func (c *CategoryClient) CreateSubCategory(ctx context.Context, token string, req *category.CreateSubCategoryRequest) (*category.SubCategory, error) {
	return c.cc.CreateSubCategory(WithAuth(ctx, token), req)
}

func (c *CategoryClient) GetSubCategories(ctx context.Context, token string, req *category.GetSubCategoriesRequest) (*category.GetSubCategoriesResponse, error) {
	return c.cc.GetSubCategories(WithAuth(ctx, token), req)
}

func (c *CategoryClient) DeleteSubCategory(ctx context.Context, token string, id int32) error {
	_, err := c.cc.DeleteSubCategory(WithAuth(ctx, token), &category.DeleteSubCategoryRequest{Id: id})
	return err
}
