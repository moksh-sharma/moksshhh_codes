#include <iostream>
#include <vector>
#include <random>
#include <ctime>
#include <algorithm>
using namespace std;

const int MAX_RETRIES = 100;
const double CONFIDENCE_THRESHOLD = 0.85;

// Step 1: Define the Graph structure using an adjacency matrix
struct Graph
{
    int n;
    vector<vector<bool>> adj;

    Graph(int size) : n(size), adj(size, vector<bool>(size, false)) {}

    void addEdge(int u, int v)
    {
        adj[u][v] = adj[v][u] = true;
    }

    bool isEdge(int u, int v) const
    {
        return adj[u][v];
    }
};

// Step 2: Define a Noisy Oracle class that simulates unknown graph with noisy responses
class NoisyOracle
{
    Graph trueGraph;
    double noiseProb;
    int queryCount = 0;
    mt19937 rng;

public:
    NoisyOracle(const Graph &g, double noise) : trueGraph(g), noiseProb(noise)
    {
        rng.seed(time(0));
    }

    // Step 3: Simulate querying an edge with noise
    bool queryEdge(int u, int v)
    {
        ++queryCount;
        bool actual = trueGraph.isEdge(u, v);
        double r = uniform_real_distribution<double>(0.0, 1.0)(rng);
        return (r < noiseProb) ? !actual : actual;
    }

    int getQueryCount() const
    {
        return queryCount;
    }
};

// Step 4: Check Isomorphism using multiple trials and confidence-based decision
bool areIsomorphic(const Graph &H, NoisyOracle &oracle)
{
    int n = H.n;
    vector<int> perm(n);
    iota(perm.begin(), perm.end(), 0);

    int successfulMatches = 0;

    for (int trial = 0; trial < MAX_RETRIES; ++trial)
    {
        random_shuffle(perm.begin(), perm.end());

        bool isMatch = true;
        for (int i = 0; i < n && isMatch; ++i)
        {
            for (int j = i + 1; j < n && isMatch; ++j)
            {
                bool expected = H.isEdge(i, j);
                bool observed = oracle.queryEdge(perm[i], perm[j]);

                if (expected != observed)
                {
                    isMatch = false;
                }
            }
        }

        if (isMatch)
            ++successfulMatches;
    }

    // Step 5: Compute confidence and return result
    double confidence = (double)successfulMatches / MAX_RETRIES;
    return confidence >= CONFIDENCE_THRESHOLD;
}

int main()
{
    int n, m;
    double noise;

    cout << "Enter number of nodes (n), number of edges (m), and noise probability (0 to 1): ";
    cin >> n >> m >> noise;

    Graph H(n);
    cout << "Enter " << m << " edges (each as two integers u v):\n";
    for (int i = 0; i < m; ++i)
    {
        int u, v;
        cin >> u >> v;
        H.addEdge(u, v);
    }

    // Simulate unknown graph G (isomorphic version of H)
    Graph unknown(n);
    vector<int> perm(n);
    iota(perm.begin(), perm.end(), 0);
    random_shuffle(perm.begin(), perm.end());

    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (H.isEdge(i, j))
                unknown.addEdge(perm[i], perm[j]);

    // Step 7: Create noisy oracle
    NoisyOracle oracle(unknown, noise);

    // Step 8: Final isomorphism decision
    bool result = areIsomorphic(H, oracle);
    if (!result && oracle.getQueryCount() >= MAX_RETRIES)
    {
        cout << "-1\n"; // Too noisy or inconclusive
    }
    else
    {
        cout << (result ? "YES" : "NO") << " with " << oracle.getQueryCount() << " queries\n";
    }

    return 0;
}