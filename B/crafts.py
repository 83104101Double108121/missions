import sys

def solve():
    # 1. Get the number of test cases (t)
    while True:
        try:
            t_input = input("Enter the number of test cases (t): ")
            t = int(t_input)
            if t <= 0:
                print("Please enter a positive integer.")
                continue
            break
        except ValueError:
            print("Invalid input! Please enter an integer for t.")

    for i in range(1, t + 1):
        # 2. Get total propulsion units (n) for each case
        while True:
            try:
                n_input = input(f"\nCase #{i} - Total propulsion units (n): ")
                n = int(n_input)
                break
            except ValueError:
                print("Invalid input! Please enter a valid integer for n.")

        # 3. Core Logic
        # Since Type A (4) and Type B (6) are both even:
        # - Any odd number is impossible.
        # - Any even number less than 4 is impossible.
        if n % 2 != 0 or n < 4:
            print(f"Result for Case #{i}: -1")
        else:
            min_crafts = (n + 5) // 6
            max_crafts = n // 4

            print(f"Result for Case #{i}: {min_crafts} {max_crafts}")

if __name__ == "__main__":
    solve()
