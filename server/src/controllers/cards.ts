import type { Request, Response } from 'express';
import type { HydratedDocument } from 'mongoose';
import Card from '../models/card.js';

type CardDocument = HydratedDocument<{
  likes: { toString(): string }[];
}>;

const withIsLiked = (card: CardDocument, userId: string | undefined) => ({
  ...card.toObject(),
  isLiked: card.likes.some((id) => id.toString() === userId),
});

export const getCards = async (req: Request, res: Response) => {
  const cards = await Card.find({}).sort({ createdAt: -1 });
  const userId = req.user?._id;

  const cardsWithIsLiked = cards.map((card) => withIsLiked(card, userId));

  res.send(cardsWithIsLiked);
};

export const createCard = async (req: Request, res: Response) => {
  const { name, link } = req.body;
  const userId = req.user?._id;
  const card = await Card.create({ name, link, owner: userId });

  res.send(withIsLiked(card, userId));
};

export const deleteCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndDelete(req.params.id);

  if (!card) {
    throw Object.assign(new Error('No se encontró ninguna tarjeta con ese id'), {
      statusCode: 404,
    });
  }

  res.send(withIsLiked(card, req.user?._id));
};

export const likeCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: req.user?._id } },
    { new: true },
  );

  if (!card) {
    throw Object.assign(new Error('No se encontró ninguna tarjeta con ese id'), {
      statusCode: 404,
    });
  }

  res.send(withIsLiked(card, req.user?._id));
};

export const dislikeCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: req.user?._id } },
    { new: true },
  );

  if (!card) {
    throw Object.assign(new Error('No se encontró ninguna tarjeta con ese id'), {
      statusCode: 404,
    });
  }

  res.send(withIsLiked(card, req.user?._id));
};
