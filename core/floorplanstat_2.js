/**
 * Module: FloorplanStat
 * Original ID: 66896
 * Exports: FloorplanStat
 */

(e, t) => {

    "use strict";
    let o;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FloorplanStat = void 0;
class i {

    get dumpTime() {

        return null  !=  this.dumpStartTime  &&  null  !=  this.dumpEndTime ? this.dumpEndTime - this.dumpStartTime : 0
    }
get dumpStringifyTime() {

    return null  !=  this.dumpStringifyStartTime  &&  null  !=  this.dumpStringifyEndTime ? this.dumpStringifyEndTime - this.dumpStringifyStartTime : 0
}
get openJsonParseTime() {

    return null  !=  this.openJsonParseEndTime  &&  null  !=  this.openJsonParseStartTime ? this.openJsonParseEndTime - this.openJsonParseStartTime : 0
}
get openLoadEntitiesTime() {

    return null  !=  this.openLoadEntitiesEndTime  &&  null  !=  this.openLoadEntitiesStartTime ? this.openLoadEntitiesEndTime - this.openLoadEntitiesStartTime : 0
}
get openPostProcessTime() {

    return null  !=  this.openPostProcessEndTime  &&  null  !=  this.openPostProcessStartTime ? this.openPostProcessEndTime - this.openPostProcessStartTime : 0
}
static instance() {

    return o  ||  (o = new i),
    o
}
}
t.FloorplanStat = i
}
