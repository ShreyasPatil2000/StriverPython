class Solution:
    def isPrime(self, n: int) -> bool:
        #your code goes here
        if n <= 1:
            return False
        if n <= 3: 
            return True
        if n % 2 == 0:
            return False
        for i in range(3, int(n**0.5) + 1, 2):
            if n % i == 0:
                return False 
        return True
        
if __name__ == "__main__":    
    ob = Solution()
    print(ob.isPrime(23))