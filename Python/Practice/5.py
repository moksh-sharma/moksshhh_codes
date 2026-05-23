t = int(input())
for _ in range(t):
    n = int(input())
    a = list(map(int, input().split()))
    if len(set(a)) == n:
        print(0)
    else:
        ok = 0
        if len(set(a)) == 1:
            ok = 1
        else:
            for k in range(1, n + 1):
                if len(set(a[k:])) == n - k:
                    ok = 1
                    break
        print(1 if ok else 2)
