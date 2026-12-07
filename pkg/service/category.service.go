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
	tokens *TokenService
}

func NewCategoryService(conn *grpc.ClientConn, tokens *TokenService) *CategoryService {
	return &CategoryService{client: client.NewCategoryClient(conn), tokens: tokens}
}

func (s *CategoryService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *CategoryService) CreateCategory(name string) (model.Category, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Category{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateCategory(ctx, token, name)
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
	token, err := s.accessToken()
	if err != nil {
		return CategoryListResult{Category: make([]model.Category, 0)}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetCategories(ctx, token, &category.GetCategoriesRequest{})
	if err != nil {
		return CategoryListResult{Category: make([]model.Category, 0)}, toErrDTO(err)
	}

	out := make([]model.Category, 0, len(res.GetCategories()))
	for _, c := range res.GetCategories() {
		out = append(out, categoryToModel(c))
	}
	return CategoryListResult{Category: out}, nil
}

func (s *CategoryService) DeleteCategory(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCategory(ctx, token, id))
}

func (s *CategoryService) CreateSubCategory(categoryId int32, name string) (model.SubCategory, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.SubCategory{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateSubCategory(ctx, token, &category.CreateSubCategoryRequest{
		CategoryId: categoryId, Name: name,
	})
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) GetSubCategories(categoryId *int32) (SubCategoryListResult, error) {
	token, err := s.accessToken()
	if err != nil {
		return SubCategoryListResult{SubCategory: []model.SubCategory{}}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetSubCategories(ctx, token, &category.GetSubCategoriesRequest{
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
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteSubCategory(ctx, token, id))
}
