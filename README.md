# Case Solver Project

A simple interactive Python script that processes multiple test cases to determine a mathematical result based on input pairs $(x, n)$.

> 🎬 **Quick Start:** You can check the `demo/` folder directly to watch a video demonstration of the project's runtime effects without running the code.

## How to Run Your Code for A and B 

### Prerequisites
Make sure you have [Python 3.x](https://python.org) installed on your system. You can check your version by running:
```bash
python --version
```

### Steps to Execute
1. Open your terminal or command prompt (CMD/PowerShell).
2. Navigate to the directory containing the script.
3. Run the script using the following command:
   ```bash
   python energy.py
   ```
   *(Note: Replace `energy.py` with the actual filename of your script if it is different.)*

4. Follow the interactive on-screen prompts to enter the required values.

---

## Any Assumptions Made

The script operates under the following logic and constraints:

1. **User Interaction & Input Format:**
   * It assumes manual, interactive input from the console rather than reading from a file or receiving command-line arguments via `sys.argv`.
   * For each test case, it expects exactly two integers separated by a single space character (e.g., `5 3`).

2. **Data Types:**
   * It assumes all valid inputs ($t$, $x$, and $n$) must be integers. Floating-point numbers (e.g., `3.5`) are treated as invalid inputs.

3. **Core Mathematical Logic:**
   * The program assumes that the final result depends entirely on the parity (even or odd) of the exponent/multiplier $n$:
     * If $n$ is **even** ($n \% 2 == 0$), the result is always assumed to be `0`.
     * If $n$ is **odd** ($n \% 2 \neq 0$), the result is always assumed to be equal to $x$.

4. **Error Handling:**
   * The script assumes the user might make input mistakes and safely catches `ValueError` exceptions to prevent crashes, prompting the user until a valid input is provided.
