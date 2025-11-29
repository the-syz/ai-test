// 图算法实现

// 图的邻接表表示
class Graph {
    private adjacencyList: Map<number, number[]>;

    constructor() {
        this.adjacencyList = new Map();
    }

    // 添加顶点
    addVertex(vertex: number): void {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }

    // 添加边
    addEdge(vertex1: number, vertex2: number): void {
        if (!this.adjacencyList.has(vertex1)) {
            this.addVertex(vertex1);
        }
        if (!this.adjacencyList.has(vertex2)) {
            this.addVertex(vertex2);
        }

        this.adjacencyList.get(vertex1)?.push(vertex2);
        this.adjacencyList.get(vertex2)?.push(vertex1);
    }

    // 获取邻接表
    getAdjacencyList(): Map<number, number[]> {
        return this.adjacencyList;
    }

    // 深度优先搜索 (DFS) - 递归
    dfsRecursive(start: number): number[] {
        const result: number[] = [];
        const visited: Set<number> = new Set();

        const dfs = (vertex: number) => {
            if (!vertex || visited.has(vertex)) return;

            visited.add(vertex);
            result.push(vertex);

            const neighbors = this.adjacencyList.get(vertex);
            if (neighbors) {
                for (const neighbor of neighbors) {
                    if (!visited.has(neighbor)) {
                        dfs(neighbor);
                    }
                }
            }
        };

        dfs(start);
        return result;
    }

    // 深度优先搜索 (DFS) - 迭代
    dfsIterative(start: number): number[] {
        const result: number[] = [];
        const visited: Set<number> = new Set();
        const stack: number[] = [start];

        visited.add(start);

        while (stack.length > 0) {
            const current = stack.pop()!;
            result.push(current);

            const neighbors = this.adjacencyList.get(current);
            if (neighbors) {
                for (const neighbor of neighbors) {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        stack.push(neighbor);
                    }
                }
            }
        }

        return result;
    }

    // 广度优先搜索 (BFS)
    bfs(start: number): number[] {
        const result: number[] = [];
        const visited: Set<number> = new Set();
        const queue: number[] = [start];

        visited.add(start);

        while (queue.length > 0) {
            const current = queue.shift()!;
            result.push(current);

            const neighbors = this.adjacencyList.get(current);
            if (neighbors) {
                for (const neighbor of neighbors) {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        queue.push(neighbor);
                    }
                }
            }
        }

        return result;
    }
}

// 加权图
class WeightedGraph {
    private adjacencyList: Map<number, { node: number; weight: number }[]>;

    constructor() {
        this.adjacencyList = new Map();
    }

    // 添加顶点
    addVertex(vertex: number): void {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }

    // 添加边
    addEdge(vertex1: number, vertex2: number, weight: number): void {
        if (!this.adjacencyList.has(vertex1)) {
            this.addVertex(vertex1);
        }
        if (!this.adjacencyList.has(vertex2)) {
            this.addVertex(vertex2);
        }

        this.adjacencyList.get(vertex1)?.push({ node: vertex2, weight });
        this.adjacencyList.get(vertex2)?.push({ node: vertex1, weight });
    }

    // Dijkstra算法 - 最短路径
    dijkstra(start: number, finish: number): {
        distance: number;
        path: number[];
    } {
        const nodes = new PriorityQueue();
        const distances: Map<number, number> = new Map();
        const previous: Map<number, number | null> = new Map();
        const path: number[] = [];
        let smallest: number;

        // 初始化距离和优先队列
        this.adjacencyList.forEach((_, vertex) => {
            if (vertex === start) {
                distances.set(vertex, 0);
                nodes.enqueue(vertex, 0);
            } else {
                distances.set(vertex, Infinity);
                nodes.enqueue(vertex, Infinity);
            }
            previous.set(vertex, null);
        });

        // 处理优先队列
        while (nodes.values.length) {
            smallest = nodes.dequeue()!.val;

            if (smallest === finish) {
                // 构建路径
                let current: number | null = finish;
                while (current !== null) {
                    path.push(current);
                    current = previous.get(current)!;
                }
                break;
            }

            if (smallest || distances.get(smallest) !== Infinity) {
                const neighbors = this.adjacencyList.get(smallest);
                if (neighbors) {
                    for (const neighbor of neighbors) {
                        // 计算新距离
                        const candidate = distances.get(smallest)! + neighbor.weight;
                        if (candidate < distances.get(neighbor.node)!) {
                            // 更新距离
                            distances.set(neighbor.node, candidate);
                            // 更新前一个节点
                            previous.set(neighbor.node, smallest);
                            // 入队
                            nodes.enqueue(neighbor.node, candidate);
                        }
                    }
                }
            }
        }

        return {
            distance: distances.get(finish) || Infinity,
            path: path.reverse()
        };
    }
}

// 优先队列实现
class PriorityQueue {
    public values: { val: number; priority: number }[];

    constructor() {
        this.values = [];
    }

    enqueue(val: number, priority: number): void {
        this.values.push({ val, priority });
        this.sort();
    }

    dequeue(): { val: number; priority: number } | undefined {
        return this.values.shift();
    }

    private sort(): void {
        this.values.sort((a, b) => a.priority - b.priority);
    }
}

// 拓扑排序 - 基于DFS
function topologicalSort(graph: Map<number, number[]>): number[] {
    const visited = new Set<number>();
    const result: number[] = [];

    const dfs = (node: number) => {
        if (visited.has(node)) return;
        visited.add(node);

        const neighbors = graph.get(node);
        if (neighbors) {
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    dfs(neighbor);
                }
            }
        }

        result.unshift(node);
    };

    graph.forEach((_, node) => {
        if (!visited.has(node)) {
            dfs(node);
        }
    });

    return result;
}

// 检测环 - 基于DFS
function hasCycle(graph: Map<number, number[]>): boolean {
    const visited = new Set<number>();
    const recursionStack = new Set<number>();

    const dfs = (node: number): boolean => {
        if (!visited.has(node)) {
            visited.add(node);
            recursionStack.add(node);

            const neighbors = graph.get(node);
            if (neighbors) {
                for (const neighbor of neighbors) {
                    if (!visited.has(neighbor) && dfs(neighbor)) {
                        return true;
                    } else if (recursionStack.has(neighbor)) {
                        return true;
                    }
                }
            }
        }

        recursionStack.delete(node);
        return false;
    };

    for (const [node] of graph) {
        if (dfs(node)) {
            return true;
        }
    }

    return false;
}

// 测试图算法
function testGraphAlgorithms(): void {
    console.log("=== 图算法测试 ===");

    // 创建无向图
    const graph = new Graph();
    graph.addVertex(1);
    graph.addVertex(2);
    graph.addVertex(3);
    graph.addVertex(4);
    graph.addVertex(5);
    graph.addVertex(6);

    graph.addEdge(1, 2);
    graph.addEdge(1, 3);
    graph.addEdge(2, 4);
    graph.addEdge(3, 5);
    graph.addEdge(4, 6);
    graph.addEdge(5, 6);

    console.log("无向图邻接表:", graph.getAdjacencyList());

    // DFS递归测试
    console.log("DFS递归:", graph.dfsRecursive(1));
    // DFS迭代测试
    console.log("DFS迭代:", graph.dfsIterative(1));
    // BFS测试
    console.log("BFS:", graph.bfs(1));

    // 创建加权图
    const weightedGraph = new WeightedGraph();
    weightedGraph.addVertex(0);
    weightedGraph.addVertex(1);
    weightedGraph.addVertex(2);
    weightedGraph.addVertex(3);
    weightedGraph.addVertex(4);
    weightedGraph.addVertex(5);

    weightedGraph.addEdge(0, 1, 4);
    weightedGraph.addEdge(0, 2, 2);
    weightedGraph.addEdge(1, 2, 1);
    weightedGraph.addEdge(1, 3, 5);
    weightedGraph.addEdge(2, 3, 8);
    weightedGraph.addEdge(2, 4, 10);
    weightedGraph.addEdge(3, 4, 2);
    weightedGraph.addEdge(3, 5, 6);
    weightedGraph.addEdge(4, 5, 3);

    // Dijkstra算法测试
    const dijkstraResult = weightedGraph.dijkstra(0, 5);
    console.log("Dijkstra最短路径:", dijkstraResult);

    // 拓扑排序测试
    const directedGraph = new Map<number, number[]>([
        [0, [1, 2]],
        [1, [3]],
        [2, [3]],
        [3, [4]],
        [4, []]
    ]);
    console.log("拓扑排序:", topologicalSort(directedGraph));

    // 环检测测试
    const cyclicGraph = new Map<number, number[]>([
        [0, [1]],
        [1, [2]],
        [2, [0]]
    ]);
    console.log("有环图检测:", hasCycle(cyclicGraph));

    const acyclicGraph = new Map<number, number[]>([
        [0, [1]],
        [1, [2]],
        [2, [3]],
        [3, []]
    ]);
    console.log("无环图检测:", hasCycle(acyclicGraph));
}

// 运行测试
testGraphAlgorithms();
