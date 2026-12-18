import serverless from 'serverless-http';
import { apiApp } from '../../api';

export const handler = serverless(apiApp);
