# 树遍历算法实现

class TreeNode:
    """树节点类"""
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

# 创建测试树
#        1
#       / \
#      2   3
#     / \ / \
#    4  5 6  7
def create_test_tree():
    root = TreeNode(1)
    root.left = TreeNode(2)
    root.right = TreeNode(3)
    root.left.left = TreeNode(4)
    root.left.right = TreeNode(5)
    root.right.left = TreeNode(6)
    root.right.right = TreeNode(7)
    return root

# 前序遍历 - 递归
def pre_order_recursive(root):
    """前序遍历：根 -> 左 -> 右"""
    result = []
    def traverse(node):
        if node:
            result.append(node.value)
            traverse(node.left)
            traverse(node.right)
    traverse(root)
    return result

# 前序遍历 - 迭代
def pre_order_iterative(root):
    """前序遍历：根 -> 左 -> 右"""
    if not root:
        return []
    
    result = []
    stack = [root]
    
    while stack:
        node = stack.pop()
        result.append(node.value)
        # 先右后左，因为栈是后进先出
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    
    return result

# 中序遍历 - 递归
def in_order_recursive(root):
    """中序遍历：左 -> 根 -> 右"""
    result = []
    def traverse(node):
        if node:
            traverse(node.left)
            result.append(node.value)
            traverse(node.right)
    traverse(root)
    return result

# 中序遍历 - 迭代
def in_order_iterative(root):
    """中序遍历：左 -> 根 -> 右"""
    if not root:
        return []
    
    result = []
    stack = []
    current = root
    
    while current or stack:
        # 遍历到最左节点
        while current:
            stack.append(current)
            current = current.left
        
        current = stack.pop()
        result.append(current.value)
        current = current.right
    
    return result

# 后序遍历 - 递归
def post_order_recursive(root):
    """后序遍历：左 -> 右 -> 根"""
    result = []
    def traverse(node):
        if node:
            traverse(node.left)
            traverse(node.right)
            result.append(node.value)
    traverse(root)
    return result

# 后序遍历 - 迭代
def post_order_iterative(root):
    """后序遍历：左 -> 右 -> 根"""
    if not root:
        return []
    
    result = []
    stack = [root]
    
    while stack:
        node = stack.pop()
        result.insert(0, node.value)  # 插入到结果列表的开头
        # 先左后右，因为结果需要反转
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    
    return result

# 层序遍历
def level_order(root):
    """层序遍历：按层级从左到右"""
    if not root:
        return []
    
    result = []
    queue = [root]
    
    while queue:
        level_size = len(queue)
        level = []
        
        for _ in range(level_size):
            node = queue.pop(0)
            level.append(node.value)
            
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        
        result.append(level)
    
    return result

# 深度优先搜索 (DFS)
def dfs(root):
    """深度优先搜索，使用递归实现"""
    result = []
    def traverse(node):
        if node:
            result.append(node.value)
            traverse(node.left)
            traverse(node.right)
    traverse(root)
    return result

# 广度优先搜索 (BFS)
def bfs(root):
    """广度优先搜索，使用队列实现"""
    if not root:
        return []
    
    result = []
    queue = [root]
    
    while queue:
        node = queue.pop(0)
        result.append(node.value)
        
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    
    return result

# 二叉树最大深度
def max_depth(root):
    """计算二叉树的最大深度"""
    if not root:
        return 0
    
    left_depth = max_depth(root.left)
    right_depth = max_depth(root.right)
    
    return max(left_depth, right_depth) + 1

# 二叉树最小深度
def min_depth(root):
    """计算二叉树的最小深度"""
    if not root:
        return 0
    
    if not root.left:
        return min_depth(root.right) + 1
    if not root.right:
        return min_depth(root.left) + 1
    
    left_depth = min_depth(root.left)
    right_depth = min_depth(root.right)
    
    return min(left_depth, right_depth) + 1

# 二叉树节点数量
def count_nodes(root):
    """计算二叉树的节点数量"""
    if not root:
        return 0
    
    return count_nodes(root.left) + count_nodes(root.right) + 1

# 二叉树叶子节点数量
def count_leaf_nodes(root):
    """计算二叉树的叶子节点数量"""
    if not root:
        return 0
    
    if not root.left and not root.right:
        return 1
    
    return count_leaf_nodes(root.left) + count_leaf_nodes(root.right)

# 主函数，测试所有遍历算法
if __name__ == "__main__":
    # 创建测试树
    root = create_test_tree()
    
    print("测试树结构：")
    print("        1")
    print("       / \")
    print("      2   3")
    print("     / \\ / \")
    print("    4  5 6  7")
    print()
    
    # 测试前序遍历
    print("前序遍历 - 递归:", pre_order_recursive(root))
    print("前序遍历 - 迭代:", pre_order_iterative(root))
    print()
    
    # 测试中序遍历
    print("中序遍历 - 递归:", in_order_recursive(root))
    print("中序遍历 - 迭代:", in_order_iterative(root))
    print()
    
    # 测试后序遍历
    print("后序遍历 - 递归:", post_order_recursive(root))
    print("后序遍历 - 迭代:", post_order_iterative(root))
    print()
    
    # 测试层序遍历
    print("层序遍历:", level_order(root))
    print()
    
    # 测试DFS和BFS
    print("深度优先搜索 (DFS):", dfs(root))
    print("广度优先搜索 (BFS):", bfs(root))
    print()
    
    # 测试其他树属性
    print("二叉树最大深度:", max_depth(root))
    print("二叉树最小深度:", min_depth(root))
    print("二叉树节点数量:", count_nodes(root))
    print("二叉树叶子节点数量:", count_leaf_nodes(root))
