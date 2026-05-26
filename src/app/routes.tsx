import { createBrowserRouter, Navigate } from 'react-router';
import { Calculator } from './pages/Calculator';
import { Step1Profile } from './components/Step1Profile';
import { Step2Scenarios } from './components/Step2Scenarios';
import { Step3Parameters } from './components/Step3Parameters';
import { Step4Results } from './components/Step4Results';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Calculator,
    children: [
      {
        index: true,
        element: <Navigate to="/step1" replace />,
      },
      {
        path: 'step1',
        Component: Step1Profile,
      },
      {
        path: 'step2',
        Component: Step2Scenarios,
      },
      {
        path: 'step3',
        Component: Step3Parameters,
      },
      {
        path: 'results',
        Component: Step4Results,
      },
    ],
  },
]);
