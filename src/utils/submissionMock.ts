
export function simulateSubmission(): Promise<void> {
  return new Promise((resolve, reject) => {
    const delayMs = 2000 + Math.random() * 1000; // 2–3 seconds

    setTimeout(() => {
      const success = Math.random() < 0.7; // 70% success, 30% failure

      if (success) {
        resolve();
      } else {
        reject(new Error('Submission failed. Please try again.'));
      }
    }, delayMs);
  });
}