package service

import (
	"context"
	"time"

	"google.golang.org/grpc"
	"google.golang.org/protobuf/types/known/structpb"

	card "dragonfieldclient/gen/api/card"
	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/model"
)

const rpcTimeout = 10 * time.Second

type CardService struct {
	client *client.CardClient
	tokens *TokenService
}

func NewCardService(conn *grpc.ClientConn, tokens *TokenService) *CardService {
	return &CardService{client: client.NewCardClient(conn), tokens: tokens}
}

// accessToken — единая точка получения access-токена для RPC.
// Возвращает ошибку, уже приведённую к DTO, чтобы не дублировать toErrDTO в каждом методе.
func (s *CardService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *CardService) CreateCard(
	categoryId int32, subCategoryId int32,
	name, subtitle, description, label string,
	gallery []string,
	tagIds, relatedIds []int32,
	attributes map[string]any,
) (model.Card, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Card{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	var attrs *structpb.Struct
	if attributes != nil {
		attrs, err = structpb.NewStruct(attributes)
		if err != nil {
			return model.Card{}, toErrDTO(err)
		}
	}

	res, err := s.client.CreateCard(ctx, token, &card.CreateCardRequest{
		CategoryId: categoryId, SubCategoryId: subCategoryId,
		Name: name, Subtitle: subtitle, Description: description, Label: label,
		Gallery: gallery, TagIds: tagIds, RelatedIds: relatedIds,
		Attributes: attrs,
	})
	if err != nil {
		return model.Card{}, toErrDTO(err)
	}
	return cardToModel(res), nil
}

func (s *CardService) GetCard(id int32) (model.Card, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Card{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetCard(ctx, token, id)
	if err != nil {
		return model.Card{}, toErrDTO(err)
	}
	return cardToModel(res), nil
}

type CardListResult struct {
	Cards []model.Card `json:"cards"`
	Total int32        `json:"total"`
}

func (s *CardService) GetCards(skip, take int32, categoryId, subCategoryId, authorId *int32, search *string, tagIds []int32) (CardListResult, error) {
	token, err := s.accessToken()
	if err != nil {
		return CardListResult{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetCards(ctx, token, &card.GetCardsRequest{
		Skip: skip, Take: take,
		CategoryId: categoryId, SubCategoryId: subCategoryId, AuthorId: authorId,
		Search: search, TagIds: tagIds,
	})
	if err != nil {
		// res может быть nil при ошибке — защищаемся от паники на GetCards/GetTotal
		out := CardListResult{Cards: make([]model.Card, 0)}
		if res != nil {
			out.Total = res.GetTotal()
		}
		return out, toErrDTO(err)
	}

	out := CardListResult{
		Cards: make([]model.Card, 0, len(res.GetCards())),
		Total: res.GetTotal(),
	}
	for _, c := range res.GetCards() {
		out.Cards = append(out.Cards, cardToModel(c))
	}
	return out, nil
}

func (s *CardService) UpdateCard(req UpdateCardInput) (model.Card, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Card{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	pb := &card.UpdateCardRequest{
		Id:         req.Id,
		CategoryId: req.CategoryId, SubCategoryId: req.SubCategoryId,
		Name: req.Name, Subtitle: req.Subtitle, Description: req.Description, Label: req.Label,
		Gallery: req.Gallery, TagIds: req.TagIds, RelatedIds: req.RelatedIds,
	}
	if req.Attributes != nil {
		attrs, err := structpb.NewStruct(req.Attributes)
		if err != nil {
			return model.Card{}, toErrDTO(err)
		}
		pb.Attributes = attrs
	}

	res, err := s.client.UpdateCard(ctx, token, pb)
	if err != nil {
		return model.Card{}, toErrDTO(err)
	}
	return cardToModel(res), nil
}

func (s *CardService) DeleteCard(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCard(ctx, token, id))
}

type UpdateCardInput struct {
	Id            int32          `json:"id"`
	CategoryId    *int32         `json:"categoryId"`
	SubCategoryId *int32         `json:"subCategoryId"`
	AuthorId      *int32         `json:"authorId"`
	Name          *string        `json:"name"`
	Subtitle      *string        `json:"subtitle"`
	Description   *string        `json:"description"`
	Label         *string        `json:"label"`
	Gallery       []string       `json:"gallery"`
	TagIds        []int32        `json:"tagIds"`
	RelatedIds    []int32        `json:"relatedIds"`
	Attributes    map[string]any `json:"attributes"`
}
