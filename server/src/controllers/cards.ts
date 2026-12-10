import type { Request, Response } from 'express';
import type { HydratedDocument } from 'mongoose';
import Card from '../models/card.js';
import HttpError from '../utils/http-error.js';

type CardDocument = HydratedDocument<{
  likes: { toString(): string }[];
}>;

const withIsLiked = (card: CardDocument, userId: string | undefined) => ({
  ...card.toObject(),
  isLiked: card.likes.some((id) => id.toString() === userId),
});

// Primero se comprueba que la tarjeta exista (404) y después de quién es
// (403). Así un id que no existe nunca confirma nada.
const findOwnCard = async (cardId: string, userId: string | undefined) => {
  const card = await Card.findById(cardId);

  if (!card) {
    throw new HttpError(404, 'No se encontró ninguna tarjeta con ese id');
  }

  if (card.owner.toString() !== userId) {
    throw new HttpError(403, 'No puedes modificar la tarjeta de otra persona');
  }

  return card;
};

export const getCards = async (req: Request, res: Response) => {
  const userId = req.user?._id;
  const cards = await Card.find({ owner: userId }).sort({ createdAt: -1 });

  res.send(cards.map((card) => withIsLiked(card, userId)));
};

export const createCard = async (req: Request, res: Response) => {
  const { name, link } = req.body ?? {};
  const userId = req.user?._id;
  const card = await Card.create({ name, link, owner: userId });

  res.status(201).send(withIsLiked(card, userId));
};

export const deleteCard = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const userId = req.user?._id;
  const card = await findOwnCard(req.params.id, userId);

  await card.deleteOne();

  res.send(withIsLiked(card, userId));
};

export const likeCard = async (req: Request<{ id: string }>, res: Response) => {
  const userId = req.user?._id;
  await findOwnCard(req.params.id, userId);

  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: userId } },
    { returnDocument: 'after' },
  );

  if (!card) {
    throw new HttpError(404, 'No se encontró ninguna tarjeta con ese id');
  }

  res.send(withIsLiked(card, userId));
};

export const dislikeCard = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const userId = req.user?._id;
  await findOwnCard(req.params.id, userId);

  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: userId } },
    { returnDocument: 'after' },
  );

  if (!card) {
    throw new HttpError(404, 'No se encontró ninguna tarjeta con ese id');
  }

  res.send(withIsLiked(card, userId));
};
