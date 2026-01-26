export function useReport(todos,reportRange,now){
    const startOfToday = new Date(now);
    startOfToday.setHours(0,0,0,0);

    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfToday.getDate()-startOfToday.getDay());

    const startOfMonth = new Date(
        startOfToday.getFullYear(),
        startOfToday.getMonth(),
        1
    );

    const startOfYear= new Date(
        startOfToday.getFullYear(),
        0,
        1
    );

    const isInRange=(todo)=>{
        const dueAt=new Date(todo.dueAt);

        if (reportRange==="today"){
            return dueAt>= startOfToday ;
        }
        if (reportRange==="week"){
            return dueAt>=startOfWeek ;
        }
        if (reportRange==="month"){
            return dueAt>=startOfMonth;
        }
        if (reportRange==="year"){
            return dueAt>=startOfYear ;
        }
        return true;
    };

    const getReportPriority=(todo)=>{
        const isOverdue=!todo.completed && new Date(todo.dueAt) < now ;
        if (todo.completed) return 1;
        if (!todo.completed && !isOverdue) return 2;
        return 3;
    }

    const reportTodos=todos.filter(isInRange);

    const sortedReportTodos=[...reportTodos].sort(
        (a,b) => getReportPriority(a) - getReportPriority(b)
    );

    const reportCompleted=reportTodos.filter(t=>t.completed).length;

    const reportMissed=reportTodos.filter(t=>!t.completed && new Date(t.dueAt)< now).length;

    const reportPending=reportTodos.filter(t=>!t.completed && new Date(t.dueAt) >=now).length;

    const groupBy=(keyFn)=>{
        const groups={};
        reportTodos.forEach(todo => {
            const key=keyFn(todo);
            if(!groups[key]) groups[key]=[];
            groups[key].push(todo);
        });
        return groups;
    }

    let breakdown=null;

    if (reportRange === "week") {
        breakdown = groupBy(todo => {
            const d = new Date(todo.dueAt);
            return d.toLocaleDateString(undefined, {
            weekday: "short",
            day: "numeric",
            month: "short"
            });
        });
        }
    if (reportRange === "month") {
        breakdown = groupBy(todo => {
            const d = new Date(todo.dueAt);
            const week = Math.ceil(d.getDate() / 7);

            const start = (week - 1) * 7 + 1;
            const end = Math.min(week * 7, new Date(
            d.getFullYear(),
            d.getMonth() + 1,
            0
            ).getDate());

            return `Week ${week} (${start}–${end})`;
        });
        }

    if (reportRange === "year") {
        breakdown = groupBy(todo => {
            const d = new Date(todo.dueAt);
            return d.toLocaleString("default", {
            month: "long",
            year: "numeric"
            });
        });
        }

    return {
        reportTodos,
        sortedReportTodos,
        reportCompleted,
        reportPending,
        reportMissed,
        breakdown
    };
}