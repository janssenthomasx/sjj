/**
 * Module: TaskManagerState
 * Original ID: 46559
 * Exports: NCPClipTaskManager, TaskManagerState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPClipTaskManager = t.TaskManagerState = void 0;
const i = o(24567),
n = o(55995);
var r;
! function (e) {

    e[e.Pending = 0] = "Pending",
    e[e.Running = 1] = "Running",
    e[e.Finished = 2] = "Finished"
}(r = t.TaskManagerState  ||  (t.TaskManagerState = {
}));
class a {

    static enable() {

        this._enabled = !0
    }
static disable() {

    this._enabled = !1
}
static addClipTask(e, t, o) {

    if (this._enabled  &&  !o.isFlagOn(i.EntityFlagEnum.hidden)  &&  !o.isFlagOn(i.EntityFlagEnum.removed)) return this._clipTaskMap.set(e, {

        taskFn: t,
        entity: o
    }),
this._signalHook.listen(o.signalRemoved, (() => {

    this._signalHook.unlisten(o.signalRemoved), this.clearTask(e)
})),
this._state   == =  r.Finished  &&  (this._state = r.Pending, this.clipTaskSignal.dispatch({

    state: r.Pending
})),
{

    run: (...o) => {

        this._state = r.Running;
        const i = t(...o);
        return this._completeTask(e),
        i
    },
delete: () => {

    this.clearTask(e)
}
}
}
static _completeTask(e) {

    this.clearTask(e),
    0   == =  this._clipTaskMap.size  &&  (this._state = r.Finished, this.clipTaskSignal.dispatch({

        state: r.Finished
    }))
}
static clearTask(e) {

    const t = this._clipTaskMap.get(e);
    t  &&  (this._signalHook.unlisten(t.entity.signalRemoved), this._clipTaskMap.delete(e)),
    0   == =  this._clipTaskMap.size  &&  (this._state = r.Finished)
}
static clearAllTasks() {

    this._clipTaskMap = new Map,
    this._signalHook.unlistenAll(),
    this._state = r.Finished
}
}
t.NCPClipTaskManager = a,
a.clipTaskSignal = new n.Signal,
a._clipTaskMap = new Map,
a._enabled = !1,
a._state = r.Finished,
a._signalHook = new n.SignalHook
}
