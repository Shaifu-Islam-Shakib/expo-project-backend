import User from '../../../../model/user.model.js';
import {
  notFoundError,
  serverError,
  authenticationError,
  badRequestError
} from '../../../../utils/errors.js';
import cloudinary from '../../../../utils/cloudinary.js';
import * as userService from '../../../../lib/user/index.js';
const updateImage = async (req, res, next) => {
  try {
    const { userId } = req.params;
    // const { avater, cover } = req.files;

    const avater = req.files.avater;
    const cover = req.files.cover;
    //const uri = avater ? await cloudinary(avater[0].path):null;
    const avaterUri = avater ? await cloudinary(avater[0].path) : null;
    const coverUri = cover ? await cloudinary(cover[0].path) : null;

    const user = await userService.updateImage({ userId, coverUri, avaterUri });
    //console.log({ ...user })
    const payload = {
      code: 200,
      message: 'Image updated successfully',
      data: user
    };
    res.status(200).json(payload);
  } catch (err) {
    next(serverError(err.message));

  }
};
export default updateImage;