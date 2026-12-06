package service

import (
	"time"

	card "dragonfieldclient/gen/api/card"
	category "dragonfieldclient/gen/api/category"
	tag "dragonfieldclient/gen/api/tag"
	user "dragonfieldclient/gen/api/user"
	"dragonfieldclient/pkg/model"
)

func cardToModel(c *card.Card) model.Card {
	if c == nil {
		return model.Card{}
	}
	out := model.Card{
		IdType:        model.IdType{Id: int(c.GetId())},
		CategoryId:    int(c.GetCategoryId()),
		SubCategoryId: int(c.GetSubCategoryId()),
		AuthorId:      int(c.GetAuthorId()),
		Name:          c.GetName(),
		SubTitle:      c.GetSubtitle(),
		Description:   c.GetDescription(),
		Label:         c.GetLabel(),
		Gallery:       c.GetGallery(),
	}
	if c.GetAttributes() != nil {
		out.Attributes = c.GetAttributes().AsMap()
	}
	if c.GetCreatedAt() != nil {
		out.CreatedAt = c.GetCreatedAt().AsTime()
	}
	if c.GetUpdatedAt() != nil {
		out.UpdatedAt = c.GetUpdatedAt().AsTime()
	}
	if c.GetCategory() != nil {
		cat := categoryToModel(c.GetCategory())
		out.Category = &cat
	}
	if c.GetSubCategory() != nil {
		sub := subCategoryToModel(c.GetSubCategory())
		out.SubCategory = &sub
	}
	if c.GetAuthor() != nil {
		u := userToModel(c.GetAuthor())
		out.Author = &u
	}
	for _, t := range c.GetTags() {
		out.Tags = append(out.Tags, tagToModel(t))
	}
	for _, r := range c.GetRelated() {
		out.Related = append(out.Related, cardToModel(r))
	}
	return out
}

func tagToModel(t *tag.Tag) model.Tag {
	return model.Tag{IdType: model.IdType{Id: int(t.GetId())}, Name: t.GetName()}
}

func categoryToModel(c *category.Category) model.Category {
	return model.Category{IdType: model.IdType{Id: int(c.GetId())}, Name: c.GetName()}
}

func subCategoryToModel(s *category.SubCategory) model.SubCategory {
	return model.SubCategory{
		IdType:     model.IdType{Id: int(s.GetId())},
		Name:       s.GetName(),
		CategoryId: int(s.GetCategoryId()),
	}
}

func userToModel(u *user.User) model.User {
	return model.User{
		IdType: model.IdType{Id: int(u.GetId())},
		Name:   u.GetName(),
		Email:  u.GetEmail(),
		Bio:    u.GetBio(),
	}
}

func publicUserToModel(u *user.PublicUser) model.User {
	return model.User{
		IdType: model.IdType{Id: int(u.GetId())},
		Name:   u.GetName(),
		Bio:    u.GetBio(),
	}
}

// На всякий случай — чтобы компилятор не ругался, если time не используется
// в других файлах пакета.
var _ = time.Time{}
