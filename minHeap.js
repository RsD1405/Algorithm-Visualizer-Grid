class MinHeap {
    constructor() {
        this.heap = [];
    }

    enqueue(item, priority) {
        this.heap.push({ item, priority });
        this._bubbleUp();
    }

    dequeue() {
        if (this.isEmpty()) return null;
        const min = this.heap[0];
        const end = this.heap.pop();
        if (!this.isEmpty()) {
            this.heap[0] = end;
            this._bubbleDown();
        }
        return min;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    _bubbleUp() {
        let index = this.heap.length - 1;
        const element = this.heap[index];
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            let parent = this.heap[parentIndex];
            if (element.priority >= parent.priority) break;
            this.heap[index] = parent;
            index = parentIndex;
        }
        this.heap[index] = element;
    }

    _bubbleDown() {
        let index = 0;
        const length = this.heap.length;
        const element = this.heap[0];

        while (true) {
            let leftIdx = 2 * index + 1;
            let rightIdx = 2 * index + 2;
            let swapIndex = null;

            if (leftIdx < length) {
                const left = this.heap[leftIdx];
                if (left.priority < element.priority) {
                    swapIndex = leftIdx;
                }
            }

            if (rightIdx < length) {
                const right = this.heap[rightIdx];
                const left = this.heap[leftIdx]; // Safe to reference, we already checked
                if (
                    (swapIndex === null && right.priority < element.priority) ||
                    (swapIndex !== null && right.priority < left.priority)
                ) {
                    swapIndex = rightIdx;
                }
            }

            if (swapIndex === null) break;
            this.heap[index] = this.heap[swapIndex];
            index = swapIndex;
        }

        this.heap[index] = element;
    }
}
