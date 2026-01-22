/**
 * Module: DocumentManager
 * Original ID: 10629
 * Exports: DocumentManager
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.getDocManager = t.DocumentManager = void 0;
const n = o(29249),
r = o(2703),
a = o(61127),
s = o(33797),
l = o(20198);
class c {

    constructor() {

        this.logger = n.Logger.logger("HSCore.Doc"),
        this._activeDocument = void 0,
        this.transManager = new a.Manager,
        this.signalDocumentActivated = new HSCore.Util.Signal(this),
        this.signalDocumentDeactivated = new s.Signal(this),
        this.signalMetadataChanged = new s.Signal(this),
        this.signalMigrateStatus = new s.Signal(this),
        this._signalHook = new s.SignalHook(this),
        HSCore.Util.IDGenerator.register(void 0, (e => this.activeDocument.getIdGenerator(e))),
        this._registerPaveDependency()
    }
static instance() {

    return c._instance  ||  (c._instance = new c),
    c._instance
}
get isFloorplanDirty() {

    return this._lastSavedTransRequest  ! ==   this.transManager.getLatestCommittedRequest()  ||  this._lastSavedTransRequest  ! ==   this.transManager.getLatestCommittedSessionRequest()
}
set isFloorplanDirty(e) {

    e  ||  (this._lastSavedTransRequest = this.transManager.getLatestCommittedSessionRequest() ? this.transManager.getLatestCommittedSessionRequest() : this.transManager.getLatestCommittedRequest())
}
get activeDocument() {

    return this._activeDocument  ||  (this._activeDocument = new r.Floorplan(this), this._activeDocument.init()),
    this._activeDocument
}
set activeDocument(e) {

    if (e  &&  e  ! ==   this._activeDocument  &&  (this._activeDocument  &&  this.signalDocumentDeactivated.dispatch({

        floorplan: this._activeDocument
    }), this._activeDocument = e, this._activeDocument)) {

    this.signalDocumentActivated.dispatch({

        floorplan: this._activeDocument
    });
const e = this._activeDocument.designMetadata.toObject();
this.signalMetadataChanged.dispatch(e)
}
}
setActiveDocumentSilent(e) {

    this._activeDocument = e
}
get designMetadata() {

    return this.activeDocument.designMetadata
}
set designMetadata(e) {

    e  &&  e  ! ==   this.activeDocument.designMetadata  &&  (this.activeDocument.designMetadata = e)
}
get geometryManager() {

    return this.activeDocument.geometryManager
}
get associationManager() {

    return this.activeDocument.associationManager
}
init() {

    HSCore.Transaction.Api.register(this.transManager)
}
openDocument(e, t, o, n) {

    return i(this, void 0, void 0, (function* () {

        return yield this._newDocument(e, t, o, !0, n)
    }))
}
newDocument(e, t, o, n = !0, r) {

    return i(this, void 0, void 0, (function* () {

        return yield this._newDocument(e, t, o, n, r)
    }))
}
_newDocument(e, t, o, n = !0, a) {

    return i(this, void 0, void 0, (function* () {

        a  ||  (a = yield HSCore.Util.Meta.getDesignProductsMap(e, o));
        const i = new r.Floorplan(this);
        if (n) {

            this.activeDocument = i, i.init();
            const n = yield i.open(e, o, t, a);
            return {

                floorplan: i,
                context: n
            }
    } {

    const n = this._activeDocument;
    this._activeDocument = i, i.init();
    const r = yield i.open(e, o, t, a);
    return this._activeDocument = n, {

        floorplan: i,
        context: r
    }
}
}))
}
clearActiveDocument() {

    this.transManager.clear(),
    this._lastSavedTransRequest = void 0,
    this.designMetadata  &&  this.designMetadata.reset(),
    this._activeDocument  &&  this._activeDocument.clear()
}
_registerPaveDependency() {

    const e = l.ServiceManager.getMiscService();
    e.registerContentTypeEnum(HSCatalog.ContentTypeEnum),
    e.registerMetaManager(HSCatalog.MetaManager.instance()),
    e.registerSignalCreator((e => new HSCore.Util.Signal(e))),
    e.registerIDGenerator((e => this.activeDocument.getIdGenerator(HSCore.Util.IDGeneratorType.Pave).generate(e))),
    e.registerSvgConvertor(HSCore.Util.SVGUtil)
}
registerPTInstance(e) {

    l.ServiceManager.getMiscService().registerPTInstance(e)
}
}
t.DocumentManager = c,
t.getDocManager = () => c.instance()
}
