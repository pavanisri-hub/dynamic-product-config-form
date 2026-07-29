import React from 'react';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { ConfigContextProvider } from '../state/ConfigContext';

function renderApp() {
  return render(
    <ConfigContextProvider>
      <App />
    </ConfigContextProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('multi-step form flow', () => {
  it('shows validation and moves to step 2 after selecting a product type', async () => {
    const user = userEvent.setup();
    renderApp();

    expect(
      screen.getByRole('heading', { name: /Step 1: Choose Product Type/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(
      screen.getByText(/Please select a product type/i),
    ).toBeInTheDocument();

    await user.click(screen.getByLabelText(/Laptop/i));
    await user.click(screen.getByRole('button', { name: /Next/i }));

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /Step 2: Configure Components/i }),
      ).toBeInTheDocument();
    });
  });

  it('shows loading state on final submit', async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    renderApp();

    // Step 1
    await user.click(screen.getByLabelText(/Laptop/i));
    await user.click(screen.getByRole('button', { name: /Next/i }));

    // Step 2
    await user.type(screen.getByLabelText(/^CPU$/i), 'Intel i7');
    await user.type(screen.getByLabelText(/^RAM$/i), '16 GB');
    await user.type(screen.getByLabelText(/^Storage$/i), '512 GB SSD');
    await user.click(screen.getByRole('button', { name: /Next/i }));

    // Step 3
    await user.click(screen.getByRole('button', { name: /Next/i }));

    // Step 4
    await user.click(screen.getByRole('button', { name: /Submit/i }));

    expect(
      screen.getByText(/Submitting configuration, please wait/i),
    ).toBeInTheDocument();
  });
});