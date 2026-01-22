/**
 * Module: module_6129
 * Original ID: 6129
 */

(e, t, i) => {

    "use strict";
    i.r(t),
    i.d(t, {

        ContentResourceLoadingTaskEnum: () => o,
        LoadingTaskManager: () => a,
        LoadingTasks: () => l,
        ResourceLoadingStatusEnum: () => s
    });
var n = i(9859);
const s = {

    NotStarted: "notstated",
    InProgress: "inprogress",
    Completed: "completed",
    Failed: "failed",
    Canceled: "canceled"
};
Object.freeze(s);
const o = {

    model: "model",
    texture: "texture",
    topViewImage: "topviewimage",
    normalTexture: "normaltexture",
    background: "background"
};
Object.freeze(o);
class r {

    constructor(e, t) {

        this._id = e,
        this.entity = t,
        this._status = status  ||  s.NotStarted,
        this.signalStatusChanged = new n.HSCore.Util.Signal(this)
    }
get status() {

    return this._status
}
set status(e) {

    e  !=  this._status  &&  (this._status = e, this.signalStatusChanged.dispatch({

        status: e,
        task: this
    }))
}
get url() {

    return this._url
}
set url(e) {

    this._url = e
}
}
class a {

    constructor() {

        this._isFirstFlush = !0,
        this._tasks = new Set,
        this._inProgressTask = new Set,
        this.signalHook = new n.HSCore.Util.SignalHook(this),
        this.signalTaskStatusHook = new n.HSCore.Util.SignalHook(this),
        this.signalFlushBegin = new n.HSCore.Util.Signal(this),
        this.signalFlushEnd = new n.HSCore.Util.Signal(this);
        const e = HSApp.App.getApp();
        this.signalHook.listen(e.signalDocumentOpening, this.onDocumentOpening)
    }
onDocumentOpening() {

    this.clear(),
    this._isFirstFlush = !0
}
addTask(e) {

    e  &&  (this.signalTaskStatusHook.listen(e.signalStatusChanged, this.onLoadingStatusChanged), this._tasks.add(e))
}
removeTask(e) {

    e  &&  (this.signalTaskStatusHook.unlisten(e.signalStatusChanged), this._tasks.delete(e), this._inProgressTask.delete(e))
}
onLoadingStatusChanged(e) {

    const t = e.data.task;
    switch (t.status) {

        case s.InProgress:
        this._inProgressTask.add(t),
        1  ==  this._inProgressTask.size  &&  this.signalFlushBegin.dispatch({

            firstFlush: this._isFirstFlush
        });
    break;
    case s.Completed:
    case s.Failed:
    case s.Canceled:
    this._inProgressTask.delete(t),
    0  ==  this._inProgressTask.size  &&  (this.signalFlushEnd.dispatch({

        firstFlush: this._isFirstFlush
    }), this.clear(), this._isFirstFlush = !1)
}
}
clear() {

    this._tasks.clear(),
    this.signalTaskStatusHook.unlistenAll()
}
get loadingCount() {

    return this._inProgressTask.size
}
getInProgressTasks() {

    return this._filterTasks(s.InProgress)
}
getCompletedTasks() {

    return this._filterTasks(s.Completed)
}
getFailedTasks() {

    return this._filterTasks(s.Failed)
}
_filterTasks(e) {

    return Array.from(this._tasks).filter((function(t) {

        return t.status   == =  e
    }))
}
static instance() {

    return a._instance = a._instance  ||  new a,
    a._instance
}
}
class l {

    constructor(e, t) {

        this.logger = log.logger("HSApp.View.Base.LoadingTasks"),
        this._entity = e,
        this.loadingTasksByTaskId = {
        },
    t instanceof Map ? t = Array.from(t.values()) : Array.isArray(t)  ||  (t = Object.keys(t).map((function(e) {

        return t[e]
    }))),
t.forEach((e => {

    const t = new r(e, this._entity);
    this.loadingTasksByTaskId[e] = t, a.instance().addTask(t)
}))
}
resetStatus(e) {

    let t = e;
    t  ||  (t = Object.keys(this.loadingTasksByTaskId)),
    t.forEach((e => {

        this.loadingTasksByTaskId[e].status = s.NotStarted
    }))
}
dispose() {

    Object.values(this.loadingTasksByTaskId).forEach((e => {

        a.instance().removeTask(e)
    })),
this.loadingTasksByTaskId = {
}
}
onLoadingTaskBegin(e, t) {

    const n = this.loadingTasksByTaskId[e];
    if (n) n.status  ! ==   s.InProgress ? (n.url = t, n.status = s.InProgress) : i.g.DEBUG  &&  console.warn("Loading tasks already began.");
    else {

        this.logger.error("unknown task:" + e);
        const i = `Load task begin, task is unknow.taskId: ${
            e
        }, url: ${
        t
    }`;
HSApp.App.getApp().errorLogger.push(i, {

    errorStack: new Error(i),
    description: i,
    errorInfo: {

        info: i,
        path: {

            file: "homestyler-tools-web/web/app/view/base/loadingtasks.js",
            functionName: "onLoadingTaskBegin()"
        }
}
}, {
})
}
}
onLoadingTaskCompleted(e) {

    const t = this.loadingTasksByTaskId[e];
    if (t) t.status   == =  s.InProgress ? t.status = s.Completed : i.g.DEBUG  &&  console.warn("marking complete to a task that is not inprogress");
    else {

        this.logger.error("unknown task:" + e);
        const t = `Load task complete, task is unknow.taskId: ${
            e
        }`;
    HSApp.App.getApp().errorLogger.push(t, {

        errorStack: new Error(t),
        description: t,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/app/view/base/loadingtasks.js",
                functionName: "onLoadingTaskCompleted()"
            }
    }
}, {
})
}
}
onLoadingTaskFailed(e) {

    const t = this.loadingTasksByTaskId[e];
    if (t) t.status   == =  s.InProgress ? t.status = s.Failed : this.logger.warning("marking failed to a task that is not inprogress");
    else {

        this.logger.error("unknown task:" + e);
        const t = `Load task failed, task is unknow.taskId: ${
            e
        }`;
    HSApp.App.getApp().errorLogger.push(t, {

        errorStack: new Error(t),
        description: t,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/app/view/base/loadingtasks.js",
                functionName: "onLoadingTaskFailed()"
            }
    }
}, {
})
}
}
}
}
