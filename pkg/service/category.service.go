package service

import (
	"context"

	"google.golang.org/grpc"

	category "dragonfieldclient/gen/api/category"
	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/model"
)

type CategoryService struct {
	client *client.CategoryClient
	auth   *client.AuthState
}

func NewCategoryService(conn *grpc.ClientConn, auth *client.AuthState) *CategoryService {
	return &CategoryService{client: client.NewCategoryClient(conn), auth: auth}
}

func (s *CategoryService) CreateCategory(name string) (model.Category, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateCategory(ctx, s.auth.Access(), name)
	if err != nil {
		return model.Category{}, toErrDTO(err)
	}
	return categoryToModel(res), nil
}

type CategoryListResult struct {
	Category []model.Category `json:"category"`
}

type SubCategoryListResult struct {
	SubCategory []model.SubCategory `json:"subcategory"`
}

func (s *CategoryService) GetCategories() (CategoryListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetCategories(ctx, s.auth.Access(), &category.GetCategoriesRequest{})
	if err != nil {
		return CategoryListResult{make([]model.Category, 0)}, toErrDTO(err)
	}

	out := make([]model.Category, 0, len(res.GetCategories()))
	for _, c := range res.GetCategories() {
		out = append(out, categoryToModel(c))
	}
	return CategoryListResult{make([]model.Category, 0)}, nil
}

func (s *CategoryService) DeleteCategory(id int32) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCategory(ctx, s.auth.Access(), id))
}

func (s *CategoryService) CreateSubCategory(categoryId int32, name string) (model.SubCategory, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateSubCategory(ctx, s.auth.Access(), &category.CreateSubCategoryRequest{
		CategoryId: categoryId, Name: name,
	})
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) GetSubCategories(categoryId *int32) (SubCategoryListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetSubCategories(ctx, s.auth.Access(), &category.GetSubCategoriesRequest{
		CategoryId: categoryId,
	})
	if err != nil {
		return SubCategoryListResult{
			SubCategory: []model.SubCategory{},
		}, toErrDTO(err)
	}
	out := SubCategoryListResult{
		SubCategory: []model.SubCategory{},
	}
	for _, c := range res.GetSubCategories() {
		out.SubCategory = append(out.SubCategory, subCategoryToModel(c))
	}
	return out, nil
}

func (s *CategoryService) DeleteSubCategory(id int32) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteSubCategory(ctx, s.auth.Access(), id))
}
