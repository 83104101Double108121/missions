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
	        print("Invalid input! Please enter a number for t.")

	for i in range(1, t + 1):
	    # 2. Get x and n for each case
	    while True:
	        try:
	            data = input(f"Case #{i} - Enter x and n(separated by space): ").split()
	            if len(data) != 2:
	                print("Please enter exactly TWO numbers.")
	                continue
	            x = int(data[0])
	            n = int(data[1])
	            break
	        except ValueError:
	            print("Invalid input! Please enter numbers for x and n.")

	    # 3. Core Logic
	    if n % 2 == 0:
	        result = 0
	    else:
	        result = x

	    # 4. Show result
	    print(f"Result: {result}\n")

if __name__ == "__main__":
    solve()