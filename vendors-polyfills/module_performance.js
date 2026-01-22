/**
 * Module: module_performance
 * Original ID: performance
 */

function(e) {

    if (e  &&  "object"  ==  typeof e  &&  !this.hasSendPerf) {

        var n = {
        },
    t = {
    },
a = this.getConfig("autoSendPerf");
if (e.autoSend  &&  a) return t = r.ext(this.perfData  ||  {
}, e),
this.hasSendPerf = !0,
this._lg("perf", t, this.getConfig("sample"));
if (e.autoSend  &&  !a) return delete e.autoSend,
this.perfData ? (t = r.ext(this.perfData  ||  {
}, e), this.hasSendPerf = !0, this._lg("perf", t, this.getConfig("sample"))) : void(this.perfData = e);
for (var o in e)(/^t([1-9]|1[0])$/.test(o)  ||  "ctti"   == =  o  ||  "cfpt"   == =  o)  &&  (n[o] = e[o]);
if (!0   == =  e.autoSend  ||  !a  &&  (a  ||  this.perfData)) return !0  ! ==   e.autoSend  &&  !1   == =  a  &&  this.perfData ? (n = r.ext(this.perfData  ||  {
}, n), this.hasSendPerf = !0, this._lg("perf", n, this.getConfig("sample"))) : void 0;
this.perfData = r.ext(this.perfData  ||  {
}, n)
}
}
