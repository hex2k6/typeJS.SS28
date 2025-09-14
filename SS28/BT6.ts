type TaskCallback = (number: number) => void;

const task1 = (callback: TaskCallback): void => {
    setTimeout(() => {
        console.log("Task 1 được chạy");
        callback(1);
    }, 1000);
}

const task2 = (callback: TaskCallback): void => {
    setTimeout(() => {
        console.log("Task 2 được chạy");
        callback(2);
    }, 1500);
}

const task3 = (callback: TaskCallback): void => {
    setTimeout(() => {
        console.log("Task 3 được chạy");
        callback(3);
    }, 2000);
}

task1(() => {
    task2(() => {
        task3(() => {
            console.log("Hoàn thành");
        });
    });
});