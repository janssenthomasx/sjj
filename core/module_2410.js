/**
 * Module: module_2410
 * Original ID: 2410
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PAssemblyRotation: () => i
    }),
o(61227),
o(4968);
const i = {

    getContentRotations(e) {

        if (!(e  &&  e instanceof HSCore.Model.PAssembly)) return;
        if (!e.metadata  ||  !e.metadata.userFreeData  ||  !e.metadata.userFreeData.defaultValues) return;
        const t = {
        };
    return e.metadata.userFreeData.defaultValues.forEach((e => {

        const o = e.equation.toLowerCase().split(" ").join(""),
        i = o.indexOf("_opening=");
        if (-1  ! ==   i) {

            const e = o.substr(0, i),
            n = o.substr(i + 9),
            r = e.substr(e.length - 1);
            t[e] = {

                opening: n,
                rotationId: e
            }, t["".concat("id_handle").concat(r)] = {

            opening: n,
            rotationId: e
        }
}
})),
t
}
}
}
