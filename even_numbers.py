

even_numbers = []

for i in range(1, 101):
    if i % 2 == 0:
        even_numbers.append(i)

print("Even Numbers:", even_numbers)
print("Minimum:", min(even_numbers))
print("Maximum:", max(even_numbers))
print("Sum:", sum(even_numbers))