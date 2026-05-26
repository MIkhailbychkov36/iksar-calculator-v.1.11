import { RouterProvider } from 'react-router';
import { router } from './routes';
import { CalculatorProvider } from './context/CalculatorContext';

export default function App() {
  return (
    <CalculatorProvider>
      <RouterProvider router={router} />
    </CalculatorProvider>
  );
}
