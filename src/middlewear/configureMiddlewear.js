import cors from 'cors';

import morgan from 'morgan';
import express from 'express';


const configureMiddlewear = (app) => {

  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.urlencoded({ extended: true }));


  app.use(express.json());

};
export default configureMiddlewear;


