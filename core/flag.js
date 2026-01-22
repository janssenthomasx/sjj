/**
 * Module: Flag
 * Original ID: 40269
 * Exports: Flag
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Flag = void 0,
t.Flag = {

    isFlagOn: (e, t) => 0  !=  (e & t),
    isFlagOff: (e, t) => 0  ==  (e & t),
    setFlagOn: (e, t) => e | t,
    setFlagOff: (e, t) => e & ~t
}
}
