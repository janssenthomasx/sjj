/**
 * Module: PaintImageManager
 * Original ID: 81750
 * Exports: PaintImageProvider, PaintImageManager
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PaintImageProvider = t.PaintImageManager = void 0;
class o {

    constructor() {

        this._provider = new i
    }
static instance() {

    return o._instance  ||  (o._instance = new o),
    o._instance
}
set activeProvider(e) {

    this._provider = e
}
get activeProvider() {

    return this._provider
}
}
t.PaintImageManager = o;
class i {

    constructor() {

        this._id = "basic_provider"
    }
get id() {

    return this._id
}
get supportPolygon() {

    return !0
}
getBrickImageUrl(e) {

    return e  &&  e.brickPatternOption ? Promise.resolve(e.brickPatternOption.textureURI) : Promise.resolve(null)
}
getBrickImageUrlSync(e) {

    return e  &&  e.brickPatternOption ? e.brickPatternOption.textureURI : null
}
getDataImageFromCache(e) {

    return null
}
}
t.PaintImageProvider = i
}
