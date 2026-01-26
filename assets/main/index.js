window.__require = function e(t, i, n) {
    function o(r, a) {
        if (!i[r]) {
            if (!t[r]) {
                var c = r.split("/");
                if (c = c[c.length - 1], !t[c]) {
                    var l = "function" == typeof __require && __require;
                    if (!a && l) return l(c, !0);
                    if (s) return s(c, !0);
                    throw new Error("Cannot find module '" + r + "'")
                }
                r = c
            }
            var h = i[r] = {
                exports: {}
            };
            t[r][0].call(h.exports, function(e) {
                return o(t[r][1][e] || e)
            }, h, h.exports, e, t, i, n)
        }
        return i[r].exports
    }
    for (var s = "function" == typeof __require && __require, r = 0; r < n.length; r++) o(n[r]);
    return o
}({
    1: [function(e, t) {
        var i = e("./package.json").version,
            n = "en",
            o = "jp",
            s = {
                jp: {
                    play: "\u30b9\u30bf\u30fc\u30c8"
                },
                en: {
                    play: "Play Now!"
                }
            },
            r = 500;

        function a() {
            console.log("H5ad v" + i), this._isInitialised = !1, this._splashAdShown = !1
        }

        function c(e) {
            for (var t in e = e || {}) void 0 === e[t] && delete e[t];
            return e
        }

        function l(e, t) {
            console.error(e), (t = t || {}).noBreak ? t.noBreak() : (t.beforeBreak && t.beforeBreak(), t.afterBreak && t.afterBreak())
        }

        function h() {
            if (!navigator.language) return o;
            var e = navigator.language.toLowerCase().substr(0, 2);
            return s[e] ? e : n
        }
        a.prototype.initialize = function(e) {
            if (this._isInitialised) console.warn("h5ad: already initialized");
            else {
                if (this._isInitialised = !0, e && void 0 !== e.adBreakTimeout && (r = e.adBreakTimeout), !window.adsbygoogle) {
                    var t = document.createElement("script");
                    t.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", t.setAttribute("data-ad-client", "ca-pub-123456789"), t.setAttribute("data-adbreak-test", "on"), t.async = !0, document.head.appendChild(t), window.adsbygoogle = window.adsbygoogle || [], adBreak = window.adBreak = function(e) {
                        console.log("adBreak:", e), window.adsbygoogle.push(e)
                    }, adConfig = window.adConfig = function(e) {
                        console.log("adConfig:", e), window.adsbygoogle.push(e)
                    }
                }
                adConfig({
                    preloadAdBreaks: "on",
                    sound: "on"
                })
            }
        }, a.prototype.onStart = function(e) {
            if (e = e || {}, this._isInitialised || this.initialize({
                    adBreakTimeout: e.adBreakTimeout
                }), this._splashAdShown) console.warn("h5ad: onStart has already been called");
            else {
                this._splashAdShown = !0;
                var t = "";
                t += ".splahContainer {", t += "    background-color: black;", t += "    position: absolute;", t += "    width: 100%;", t += "    height: 100%;", t += "    text-align: left;", t += "}", t += ".splahContainer .gameIcon {", t += "    position: relative;", t += "    width: 100px;", t += "    height: 100px;", t += "    background-size: 100%;", t += "    transform: translate(-50%, -100%);", t += "    left: 50%;", t += "    top: 31%;", t += "    border-radius: 10px;", t += "    border: 2px white solid;", t += "    border-radius: min(2vh,2vw);", t += "    border: min(0.7vw, 0.7vh) white solid;", t += "    width: min(30vw, 20vh);", t += "    height: min(30vw, 20vh);", t += "}", t += ".splahContainer .startButton {", t += "    background-color: rgb(255, 193, 7);", t += "    padding: 20px 30px;", t += "    border-radius: 13px;", t += "    transform: translate(-50%, 100%);", t += "    left: 50%;", t += "    top: 40%;", t += "    border: 5px solid white;", t += "    position: relative;", t += "    cursor: pointer;", t += "    font-size: 26px;", t += "    font-family: arial, verdana;", t += "    color: white;", t += "    text-align: center;", t += "    transition: all 0.1s;", t += "    width: min(50vw,27vh);", t += "    padding: min(3vw,3vh);", t += "    font-size: min(4vh,9vw);", t += "    border-radius: min(2vh,2vw);", t += "    border: min(1vw, 1vh) white solid;", t += "}", t += ".splahContainer .startButton:hover {", t += "    transform: translate(-50%, 100%) scale(1.1);", t += "    background-color: rgb(255 217 104);", t += "}";
                var i = document.createElement("style");
                i.styleSheet ? i.styleSheet.cssText = t : i.appendChild(document.createTextNode(t)), document.getElementsByTagName("head")[0].appendChild(i);
                var n = document.createElement("div");
                e.color && (n.style.backgroundColor = e.color), n.className = "splahContainer";
                var o = document.createElement("div");
                o.textContent = s[h()].play, o.className = "startButton", n.appendChild(o);
                var a = document.createElement("div");
                a.className = "gameIcon", e.icon && (a.style.backgroundImage = "url(" + e.icon + ")"), n.appendChild(a), document.body.appendChild(n), o.onclick = function() {
                    afterBreakCallbackCalled = !1;
                    var t = setTimeout(function() {
                        afterBreakCallbackCalled || (afterBreakCallbackCalled = !0, e.afterBreak && e.afterBreak())
                    }, r);
                    try {
                        adBreak(c({
                            type: "start",
                            name: e.name || "splash_screen",
                            beforeAd: function() {
                                clearTimeout(t)
                            },
                            afterAd: function() {
                                afterBreakCallbackCalled || (afterBreakCallbackCalled = !0, e.afterBreak && e.afterBreak())
                            }
                        }))
                    } catch (i) {
                        l(i, e)
                    }
                    setTimeout(function() {
                        document.body.removeChild(n)
                    }, 200)
                }
            }
        }, a.prototype.onNext = function(e) {
            (e = e || {}).type = "next", this.adBreak(e)
        }, a.prototype.onBrowse = function(e) {
            (e = e || {}).type = "browse", this.adBreak(e)
        }, a.prototype.onPause = function(e) {
            (e = e || {}).type = "pause", this.adBreak(e)
        }, a.prototype.onReward = function(e) {
            (e = e || {}).type = "reward", this.adBreak(e)
        }, a.prototype.adBreak = function(e) {
            var t, i = (e = e || {}).type;
            if (-1 === ["next", "browse", "pause", "reward"].indexOf(i)) return console.error("H5ad: unknown type", i);
            t = setTimeout(function() {
                e.noBreak && e.noBreak()
            }, r);
            try {
                adBreak(c({
                    type: i,
                    name: e.name || i,
                    beforeAd: function() {
                        t && clearTimeout(t), e.beforeBreak && e.beforeBreak()
                    },
                    afterAd: e.afterBreak,
                    beforeReward: e.beforeReward,
                    adDismissed: "reward" === i ? e.adDismissed || function() {} : void 0,
                    adViewed: e.adViewed
                }))
            } catch (n) {
                l(n, e)
            }
        }, a.prototype.onMute = function() {
            adConfig({
                sound: "off"
            })
        }, a.prototype.onUnmute = function() {
            adConfig({
                sound: "on"
            })
        }, t.exports = new a
    }, {
        "./package.json": 2
    }],
    2: [function(e, t) {
        t.exports = {
            name: "h5ad",
            version: "1.1.2",
            description: "Ad API wrapper for GC Turbo hyper casual games",
            main: "index.js",
            scripts: {},
            repository: {
                type: "git",
                url: "git+https://github.com/gc-turbo/h5ad.git"
            },
            author: "GC Turbo",
            license: "",
            bugs: {
                url: "https://github.com/gc-turbo/h5ad/issues"
            },
            homepage: "https://github.com/gc-turbo/h5ad#readme"
        }
    }, {}],
    ComboBoxItem: [function(e, t) {
        "use strict";
        cc._RF.push(t, "e3eb2OoYnVNLpiehtkwiOa4", "ComboBoxItem"), cc.Class({
            extends: cc.Component,
            properties: {
                label: {
                    default: null,
                    type: cc.Label
                },
                _parentCtrl: null,
                _data: null
            },
            setData: function(e, t) {
                this._parentCtrl = e, this._data = t, this.label.string = LocalizationHelper.getText("label_text." + t.languageName)
            },
            onClickItemBtn: function() {
                this._parentCtrl.onClickItemBtn(), this._data.languageCode != LocalizationHelper.language && (LocalizationHelper.setLanguage(this._data.languageCode), this._parentCtrl.comboLabel.string = LocalizationHelper.getText("label_text." + this._data.languageName))
            }
        }), cc._RF.pop()
    }, {}],
    ComboBox: [function(e, t) {
        "use strict";
        cc._RF.push(t, "654288QCkNOzqcBu3xCbhmH", "ComboBox");
        var i = ["English", "Japanese"],
            n = ["en", "ja"];
        cc.Class({
            extends: cc.Component,
            properties: {
                triangle: cc.Node,
                comboLabel: cc.Label,
                dropDown: cc.Node,
                vLayoutNode: cc.Node,
                contentNode: cc.Node,
                itemPrefab: cc.Prefab
            },
            onLoad: function() {
                this.isDropDown = !1
            },
            start: function() {
                this.comboLabel.string = "en" == LocalizationHelper.language ? LocalizationHelper.getText("label_text.English") : LocalizationHelper.getText("label_text.Japanese")
            },
            onClickItemBtn: function(e) {
                this.rotateTriangle(), this.showHideDropDownBox(), this.isDropDown ? this.isDropDown = !1 : this.isDropDown = !0, e && this.initItems()
            },
            rotateTriangle: function() {
                if (this.isDropDown) {
                    var e = cc.rotateTo(.5, -90).easing(cc.easeCubicActionOut());
                    this.triangle.runAction(e)
                } else {
                    var t = cc.rotateTo(.5, 0).easing(cc.easeCubicActionOut());
                    this.triangle.runAction(t)
                }
            },
            showHideDropDownBox: function() {
                this.isDropDown ? this.dropDown.active = !1 : this.dropDown.active = !0
            },
            initItems: function() {
                this.vLayoutNode.removeAllChildren();
                for (var e = 0; e < i.length; e++) {
                    var t = cc.instantiate(this.itemPrefab);
                    t.getComponent("ComboBoxItem").setData(this, {
                        languageName: i[e],
                        languageCode: n[e]
                    }), this.vLayoutNode.addChild(t)
                }
            }
        }), cc._RF.pop()
    }, {}],
    Grid: [function(e, t) {
        "use strict";
        cc._RF.push(t, "83bcep2VlxDCKAZJVK1P+xd", "Grid");
        var i = cc.Enum({
            default: "default",
            mask: "maskGroup"
        });
        cc.Class({
            extends: cc.Component,
            properties: {
                highLight: cc.Node
            },
            onLoad: function() {
                var e = this;
                this.node.on(cc.Node.EventType.TOUCH_START, function() {
                    if (!e.mainScene._isTeach || e.node.group != i.default)
                        if (null != e.data.honey)
                            if (!0 === e.mainScene.isRemoving) e.mainScene.removeSameColor(e.data);
                            else {
                                if (!0 === e.mainScene.isMoving) return;
                                e.mainScene.restoreHoney(), e.startHight(), e.mainScene.startMove(e.data)
                            }
                    else e.mainScene.endMove(e.data)
                }), this.highLightTimer = 0, this.highLight.opacity = 0
            },
            init: function(e, t) {
                this.data = e, this.data.grid = this, this.mainScene = t
            },
            stopHight: function() {
                this.highLightTimer = 0, this.highLight.opacity = 0, this.node.group = i.default
            },
            startHight: function() {
                this.highLightTimer = Date.now(), this.currentTimer = Date.now(), this.highLight.opacity = 0, this.increase = !0, this.node.group = i.mask
            },
            start: function() {},
            update: function() {
                0 !== this.highLightTimer && Date.now() - this.currentTimer >= 30 && (this.currentTimer = Date.now(), this.increase ? (this.highLight.opacity += 10, this.highLight.opacity >= 255 && (this.highLight.opacity = 255, this.increase = !1)) : (this.highLight.opacity -= 10, this.highLight.opacity <= 0 && (this.highLight.opacity = 0, this.increase = !0)))
            }
        }), cc._RF.pop()
    }, {}],
    Honey: [function(e, t) {
        "use strict";
        cc._RF.push(t, "f3b51OYsdxJjqAs7sxNlfxm", "Honey"), cc.Class({
            extends: cc.Component,
            properties: {
                num: cc.Node,
                bg: cc.Node,
                bg_1: cc.Node,
                bg_2: cc.Node,
                bg_3: cc.Node,
                bg_4: cc.Node,
                bg_5: cc.Node,
                bg_6: cc.Node,
                bg_7: cc.Node,
                bg_8: cc.Node,
                bg_9: cc.Node,
                bg_10: cc.Node,
                bg_default: cc.Node
            },
            start: function() {},
            setParent: function(e) {
                this._parentCtrl = e
            },
            setLabel: function(e) {
                switch (this.bg.active = this.bg_1.active = this.bg_2.active = this.bg_3.active = this.bg_4.active = this.bg_5.active = this.bg_6.active = this.bg_7.active = this.bg_8.active = this.bg_9.active = this.bg_10.active = this.bg_default.active = !1, e) {
                    case 1:
                        this.bg.active = !0;
                        break;
                    case 2:
                        this.bg_1.active = !0;
                        break;
                    case 4:
                        this.bg_2.active = !0;
                        break;
                    case 8:
                        this.bg_3.active = !0;
                        break;
                    case 16:
                        this.bg_4.active = !0;
                        break;
                    case 32:
                        this.bg_5.active = !0;
                        break;
                    case 64:
                        this.bg_6.active = !0;
                        break;
                    case 128:
                        this.bg_7.active = !0;
                        break;
                    case 256:
                        this.bg_8.active = !0;
                        break;
                    case 512:
                        this.bg_9.active = !0;
                        break;
                    case 1024:
                        this.bg_10.active = !0;
                        break;
                    default:
                        this.bg_default.active = !0
                }
                this.num.getComponent("NumList").setNum(e)
            },
            show: function(e, t, i) {
                this.setLabel(t.num), this.node.parent = e, this.node.setPosition(t.pos), this.node.setScale(0, 0), this.node.opacity = 255, cc.Tween.stopAllByTarget(this.node);
                var n = 1;
                this._parentCtrl && (n = this._parentCtrl.getConfig().scale), cc.tween(this.node).to(1, {
                    scale: n
                }, {
                    easing: "elasticOut"
                }).call(function() {
                    null != i && i()
                }).start()
            },
            hide: function() {
                var e = this;
                this.node.setScale(1, 1), cc.tween(this.node).to(.8, {
                    scale: 0
                }, {
                    easing: "elasticIn"
                }).call(function() {
                    e.node.parent = null
                }).start()
            }
        }), cc._RF.pop()
    }, {}],
    LanguageData: [function(e, t) {
        "use strict";
        cc._RF.push(t, "31e138UXBhB5qwuxOaE7JZ1", "LanguageData");
        var i = e("polyglot.min"),
            n = null;

        function o(e) {
            return window.i18n.languages[e]
        }

        function s(e) {
            e && (n ? n.replace(e) : n = new i({
                phrases: e,
                allowMissing: !0
            }))
        }
        window.i18n || (window.i18n = {
            languages: {},
            curLang: ""
        }), t.exports = {
            init: function(e) {
                if (e !== window.i18n.curLang) {
                    var t = o(e) || {};
                    window.i18n.curLang = e, s(t), this.inst = n
                }
            },
            t: function(e, t) {
                if (n) return n.t(e, t)
            },
            inst: n,
            updateSceneRenderers: function() {
                for (var e = cc.director.getScene().children, t = [], i = 0; i < e.length; ++i) {
                    var n = e[i].getComponentsInChildren("LocalizedLabel");
                    Array.prototype.push.apply(t, n)
                }
                for (var o = 0; o < t.length; ++o) {
                    var s = t[o];
                    s.node.active && s.updateLabel()
                }
                for (var r = [], a = 0; a < e.length; ++a) {
                    var c = e[a].getComponentsInChildren("LocalizedSprite");
                    Array.prototype.push.apply(r, c)
                }
                for (var l = 0; l < r.length; ++l) {
                    var h = r[l];
                    h.node.active && h.updateSprite(window.i18n.curLang)
                }
            }
        }, cc._RF.pop()
    }, {
        "polyglot.min": "polyglot.min"
    }],
    LimitClick: [function(e, t) {
        "use strict";
        cc._RF.push(t, "e5a03LHvglDpLirPzfiLGzz", "LimitClick"), cc.Class({
            extends: cc.Component,
            properties: {
                _startTimer: 0,
                _allowClick: !0
            },
            onLoad: function() {
                this.time = 300
            },
            clickTime: function(e) {
                return null != e && null != e && (this.time = e), !1 !== this._allowClick && (this._startTimer = Date.now(), this._allowClick = !1, !0)
            },
            update: function() {
                Date.now() - this._startTimer >= this.time && (this._allowClick = !0)
            }
        }), cc._RF.pop()
    }, {}],
    LocalizationHelper: [function(e, t) {
        "use strict";
        cc._RF.push(t, "fe46fQs9fJFnZhJJkECJfLR", "LocalizationHelper");
        var i = function() {
            function t() {
                this.languageData = null
            }
            var i = t.prototype;
            return i.init = function() {
                this.language = cc.sys.localStorage.getItem("beeconect_lang"), this.language || (this.language = this._getBrowserLanguage()), cc.sys.localStorage.setItem("beeconect_lang", this.language), this.languageData = e("LanguageData"), this.languageData.init(this.language)
            }, i.getText = function(e) {
                return this.languageData.t(e)
            }, i.setLanguage = function(e) {
                this.language = e, cc.sys.localStorage.setItem("beeconect_lang", this.language), this.languageData.init(this.language), this.languageData.updateSceneRenderers()
            }, i._getBrowserLanguage = function() {
                var e, t, i = window.navigator,
                    n = ["language", "browserLanguage", "systemLanguage", "userLanguage"];
                if (Array.isArray(i.languages))
                    for (e = 0; e < i.languages.length; e++)
                        if ((t = i.languages[e]) && t.length) return t.slice(0, 2);
                for (e = 0; e < n.length; e++)
                    if ((t = i[n[e]]) && t.length) return t.slice(0, 2);
                return null
            }, t
        }();
        t.exports = new i, window.LocalizationHelper = e("LocalizationHelper"), cc._RF.pop()
    }, {
        LanguageData: "LanguageData",
        LocalizationHelper: "LocalizationHelper"
    }],
    LocalizedLabel: [function(e, t) {
        "use strict";
        cc._RF.push(t, "85fa0KsWHVCBofvyuY2la/x", "LocalizedLabel");
        var i = e("LanguageData");
        cc.Class({
            extends: cc.Component,
            editor: {
                executeInEditMode: !0,
                menu: "i18n/LocalizedLabel"
            },
            properties: {
                dataID: {
                    get: function() {
                        return this._dataID
                    },
                    set: function(e) {
                        this._dataID !== e && (this._dataID = e, this.updateLabel())
                    }
                },
                _dataID: ""
            },
            onLoad: function() {
                i.inst || i.init(), this.fetchRender()
            },
            fetchRender: function() {
                var e = this.getComponent(cc.Label);
                if (e) return this.label = e, void this.updateLabel()
            },
            updateLabel: function() {
                this.label ? i.t(this.dataID) && (this.label.string = i.t(this.dataID)) : cc.error("Failed to update localized label, label component is invalid!")
            }
        }), cc._RF.pop()
    }, {
        LanguageData: "LanguageData"
    }],
    LocalizedSprite: [function(e, t) {
        "use strict";
        cc._RF.push(t, "ec55bdFcLtEn5n7fz3twVni", "LocalizedSprite");
        var i = e("SpriteFrameSet");
        cc.Class({
            extends: cc.Component,
            editor: {
                executeInEditMode: !0,
                inspector: "packages://i18n/inspector/localized-sprite.js",
                menu: "i18n/LocalizedSprite"
            },
            properties: {
                spriteFrameSet: {
                    default: [],
                    type: i
                }
            },
            onLoad: function() {
                this.fetchRender()
            },
            fetchRender: function() {
                var e = this.getComponent(cc.Sprite);
                if (e) return this.sprite = e, void this.updateSprite(window.i18n.curLang)
            },
            getSpriteFrameByLang: function(e) {
                for (var t = 0; t < this.spriteFrameSet.length; ++t)
                    if (this.spriteFrameSet[t].language === e) return this.spriteFrameSet[t].spriteFrame
            },
            updateSprite: function(e) {
                if (this.sprite) {
                    var t = this.getSpriteFrameByLang(e);
                    !t && this.spriteFrameSet[0] && (t = this.spriteFrameSet[0].spriteFrame), this.sprite.spriteFrame = t
                } else cc.error("Failed to update localized sprite, sprite component is invalid!")
            }
        }), cc._RF.pop()
    }, {
        SpriteFrameSet: "SpriteFrameSet"
    }],
    MainGame: [function(e, t) {
        "use strict";
        cc._RF.push(t, "91c5eTWfp9Ez55LTZEDxEG9", "MainGame");
        var i = e("h5ad"),
            n = e("utils"),
            o = cc.Enum({
                default: "default",
                mask: "maskGroup"
            }),
            s = {
                scale: 1.3,
                maxHiveNum: 7,
                size: {
                    width: 83.2,
                    height: 96.2
                }
            };
        cc.Class({
            extends: cc.Component,
            properties: {
                honeyPrefab: cc.Prefab,
                honeyList: [cc.Node],
                honeyPool: [cc.Node],
                gridPrefab: cc.Prefab,
                openList: [],
                closeList: [],
                gameOverNode: cc.Node,
                scoreLabel: cc.Label,
                coinLabel: cc.Label,
                gridsBgList: {
                    default: [],
                    type: cc.SpriteFrame
                },
                gridsBg: cc.Node,
                container: cc.Node,
                gameOverScoreLabel: cc.Label,
                honeyNumList: [cc.Node],
                tip: cc.Node,
                startNode: cc.Node,
                highestScoreLabel: cc.Label,
                highestScoreLabel1: cc.Label,
                skillNode: cc.Node,
                refreshCoin: 25,
                remove1Coin: 40,
                remove5Coin: 75,
                removeColorCoin: 150,
                refreshCoinLabel: cc.Label,
                remove1CoinLabel: cc.Label,
                remove5CoinLabel: cc.Label,
                removeColorCoinLabel: cc.Label,
                moveAudio: cc.AudioSource,
                mergeAudio: cc.AudioSource,
                endAudio: cc.AudioSource,
                skillAudio_1: cc.AudioSource,
                skillAudio_23: cc.AudioSource,
                skillAudio_4: cc.AudioSource,
                skillTip: cc.Node,
                muteBtn: cc.Node,
                unmuteBtn: cc.Node,
                languageToggle: cc.Node,
                tutorailNode: cc.Node,
                mCamera: {
                    default: null,
                    type: cc.Camera
                },
                tCamera: {
                    default: null,
                    type: cc.Camera
                },
                fingerNode: {
                    default: null,
                    type: cc.Node
                },
                loadingNode: {
                    default: null,
                    type: cc.Node
                },
                _isTeach: !1,
                _bestList: [],
                _endGrid: null,
                _megerNumber: 0,
                plusButton: cc.Node
            },
            showTip: function() {
                var e = this;
                !0 !== this.isShowTip && (this.tip.active = !0, this.tip.opacity = 255, this.isShowTip = !0, this.tip.setScale(0, 0), this.tip.setPosition(0, 0), cc.tween(this.tip).to(1, {
                    scale: 1
                }, {
                    easing: "elasticOut"
                }).call(function() {
                    setTimeout(function() {
                        cc.tween(e.tip).to(.5, {
                            position: cc.v2(0, 450),
                            opacity: 0
                        }).call(function() {
                            e.isShowTip = !1
                        }).start()
                    }, 1e3)
                }).start())
            },
            onLoad: function() {
                var e = this;
                LocalizationHelper.init(), n.gtaInit("321085", "0033cb7f59e3cd9a32e9a1abd8807afa");
                var t = {
                    weblinkSource: n.getWeblinkSource(),
                    gameName: n.getAppName(),
                    version: "1.0.0"
                };
                n.gtaSetUserProperties(t), n.gtaPushEvent("gameSession", t), this.randomNumberList = [1, 2, 4, 8], this.initGrids(), this.currentMoveGrid = null, this.gameOverNode.active = !1, this.currentScore = 0, this.currentCoin = 0, this.coinLabel.string = "" + this.currentCoin, this.scoreLabel.string = LocalizationHelper.getText("label_text.score") + ": " + this.currentScore, this.gameOverScoreLabel.string = this.currentScore;
                for (var o = 0; o < 5; o++) this.honeyNumList[o].setScale(0, 0);
                this.gridsBg.active = !0, this.container.active = !0, this.gridsBg.getComponent(cc.Sprite).spriteFrame = this.gridsBgList[0], this.gridsBg.setScale(0, 0), this.isRemoving = !1, this.tip.active = !1, this.isShowTip = !1, this.tip.opacity = 255, this.tip.setScale(0, 0), this.tip.setPosition(0, 0), this.startNode.opacity = 255, this.startNode.active = !0, this.highestScore = cc.sys.localStorage.getItem("highestScore"), null == this.highestScore && (this.highestScore = 0), this.highestScoreLabel.string = this.highestScoreLabel1.string = "" + this.highestScore, this.skillNode.active = !1, this.refreshCoinLabel.string = "" + this.refreshCoin, this.remove1CoinLabel.string = "" + this.remove1Coin, this.remove5CoinLabel.string = "" + this.remove5Coin, this.removeColorCoinLabel.string = "" + this.removeColorCoin, this.skillTip.active = !1, this.currentTimer = Date.now(), this.limitClick = this.node.getComponent("LimitClick"), this.isMute = !1, this.muteBtn.active = !this.isMute, this.unmuteBtn.active = this.isMute, this._isTeach = !0, this.isMoving = !1, this.isGameSnacks = !0, this.isAudioEnabled = !0, 0 == this.isGameSnacks && i.onStart({
                    icon: n.getResourceUrl("icon"),
                    color: "#E88029",
                    afterBreak: function() {
                        var e = new Object;
                        e.adType = "Interstitial", e.gameName = n.getAppName(), e.weblinkSource = n.getWeblinkSource(), e.gameFeature = "interstitialAD_start", n.gtaPushEvent("AdShowSuccess", e)
                    },
                    adBreakTimeout: 3e3
                }), this.tutorailNode.active = !1, 1 == this.isGameSnacks && (GAMESNACKS.subscribeToAudioUpdates(function(t) {
                    e.isAudioEnabled = t, t ? e.unmute(!0) : e.mute(!0)
                }), GAMESNACKS.gameReady()), this.showAdFn = null
            },
            onClickGetStars: function() {
                var e = this;
                this.adsCompleteCallback = function(t) {
                    1 == t && (e.currentCoin += 100, e.coinLabel.string = "" + e.currentCoin)
                }, null != this.showAdFn && this.showAdFn(), this.plusButton.active = !1
            },
            mute: function(e) {
                null != e && (this.isMute = !0, this.muteBtn.active = !this.isMute, this.unmuteBtn.active = this.isMute), this.node.getComponent("cc.AudioSource").stop(), 0 == this.isGameSnacks && n.onMute()
            },
            unmute: function(e) {
                0 != this.isAudioEnabled && (null != e && (this.isMute = !1, this.muteBtn.active = !this.isMute, this.unmuteBtn.active = this.isMute), 0 == this.isMute && this.node.getComponent("cc.AudioSource").play(), 0 == this.isGameSnacks && n.onUnmute())
            },
            startGame: function() {
                var e = this;
                cc.tween(this.gridsBg).to(1, {
                    scale: s.scale
                }, {
                    easing: "elasticOut"
                }).call(function() {
                    e.preloadHoneyNum(!0), e.createRandomGrids(10)
                }).start()
            },
            startTutorial: function() {
                if (this._isTeach) {
                    this.plusButton.active = !1;
                    var e = this.getHoneyGrids();
                    if (0 !== e.length) {
                        this.tutorailNode.active = !0, e.sort(function(e, t) {
                            var i = e.hasOwnProperty("getGroup") ? e.getGroup.length : 1;
                            return (t.hasOwnProperty("getGroup") ? t.getGroup.length : 1) - i
                        });
                        var t = {
                                array: [],
                                maxCombine: 0
                            },
                            i = {
                                array: [],
                                maxCombine: 0
                            },
                            n = {
                                array: [],
                                maxCombine: 0
                            },
                            s = {
                                array: [],
                                maxCombine: 0
                            },
                            r = [];
                        r.push(t), r.push(i), r.push(n), r.push(s);
                        for (var a = 0; a < e.length; a++) {
                            var c = e[a];
                            1 == c.num ? (t.array.push(c), c.getGroup && c.getGroup.length > t.maxCombine && (t.maxCombine = c.getGroup.length)) : 2 == c.num ? (i.array.push(c), c.getGroup && c.getGroup.length > i.maxCombine && (i.maxCombine = c.getGroup.length)) : 4 == c.num ? (n.array.push(c), c.getGroup && c.getGroup.length > n.maxCombine && (n.maxCombine = c.getGroup.length)) : 8 == c.num && (s.array.push(c), c.getGroup && c.getGroup.length > s.maxCombine && (s.maxCombine = c.getGroup.length))
                        }
                        r.sort(function(e, t) {
                            var i = e.maxCombine,
                                n = t.maxCombine;
                            return i == n ? t.array.length - e.array.length : n - i
                        });
                        var l = this.getTargetArray(r.concat([]));
                        l || (l = r[0]);
                        var h = [];
                        l.array[0].hasOwnProperty("getGroup") && (h = h.concat(l.array[0].getGroup));
                        for (var u = this.getCombineRoundNodeList(h), d = r.indexOf(l), g = r[d].array, p = new Array, m = 0; m < g.length; m++) {
                            var f = g[m];
                            if (-1 == h.indexOf(f)) {
                                for (var v = new Array, b = 0; b < u.length; b++) {
                                    var C = u[b],
                                        y = this.getPath(f, C);
                                    y && (y.splice(0, 0, f), v.push(y))
                                }
                                p.push(v)
                            }
                        }
                        p.forEach(function(e) {
                            e.sort(function(e, t) {
                                return e.length - t.length
                            })
                        });
                        var k = [];
                        if (p.forEach(function(e) {
                                k.push(e[0])
                            }), k.sort(function(e, t) {
                                return e.length - t.length
                            }), this._bestList = k[0], this._bestList && !(this._bestList.length <= 0)) {
                            var L = this._bestList[0];
                            L.honey && (L.honey.group = o.mask), L.grid && (L.grid.node.group = o.mask, this.playFingerAnimation(!0, L.grid.node))
                        }
                    }
                }
            },
            stopTutorial: function() {
                this._isTeach = !1, this.tutorailNode.active = !1;
                for (var e = 0; e < this.gridList.length; e++) {
                    var t = this.gridList[e];
                    t && (t.honey && (t.honey.group = o.default), t.grid && (t.grid.node.group = o.default))
                }
                this.getAds()
            },
            getTargetArray: function(e) {
                var t = e[0];
                if (!t) return null;
                if (t.array.length <= 1 || t.maxCombine <= 1) return t;
                if (t.array.length <= t.maxCombine) try {
                    this.getTargetArray(e.splice(0, 1))
                } catch (i) {
                    this.stopTutorial()
                }
            },
            getCombineRoundNodeList: function(e) {
                for (var t = [], i = 0; i < e.length; i++)
                    for (var n = e[i], o = this.getRoundNode(n, !0), s = 0; s < o.length; s++) o[s] && null == o[s].honey && -1 == t.indexOf(o[s]) && t.push(o[s]);
                return t
            },
            onClickStartBtn: function() {
                var e = this;
                0 != this.limitClick.clickTime() && (this.languageToggle.active = !1, cc.tween(this.startNode).to(1, {
                    opacity: 0
                }).call(function() {
                    e.startNode.active = !1, e.startGame()
                }).start(), !1 === this.isMute && (0 == this.isGameSnacks || 1 == this.isGameSnacks && GAMESNACKS.isAudioEnabled()) && (this.node.getComponent("cc.AudioSource").volume = .5, this.node.getComponent("cc.AudioSource").play(), this.node.getComponent("cc.AudioSource").loop = !0))
            },
            onClickSkillBtn: function() {
                var e = this;
                0 != this.limitClick.clickTime() && !0 !== this.skillNode.active && (this._isTeach || (1 != this.isGameSnacks ? (this.loadingNode.active = !0, n.showAds("browse", !1, function(t) {
                    e.loadingNode.active = !1;
                    var i = new Object;
                    i.adType = "Interstitial", i.gameName = n.getAppName(), i.gameFeature = "interstitialAD_skill", i.weblinkSource = n.getWeblinkSource(), t ? n.gtaPushEvent("AdShowSuccess", i) : n.gtaPushEvent("AdShowFail", i), e.openSkillsMenu()
                })) : this.openSkillsMenu()))
            },
            getAds: function() {
                var e = this;
                this.plusButton.active = !1, this._isTeach || (null == this.showAdFn ? GAMESNACKS.rewardedAdOpportunity({
                    beforeReward: function(t) {
                        e.showAdFn = t, e.currentCoin < 100 && (e.plusButton.active = !0)
                    },
                    beforeBreak: function() {
                        cc.director.pause(), cc.audioEngine.pauseAll(), e.mute()
                    },
                    adComplete: function() {
                        e.adsCompleteCallback && e.adsCompleteCallback(!0)
                    },
                    adDismissed: function() {
                        e.adsCompleteCallback && e.adsCompleteCallback(!1)
                    },
                    afterBreak: function() {
                        cc.director.resume(), e.unmute(), e.showAdFn = null
                    }
                }) : this.currentCoin < 100 && (this.plusButton.active = !0))
            },
            openSkillsMenu: function() {
                this.skillNode.active = !0, this.skillNode.setScale(0, 0), cc.tween(this.skillNode).to(.8, {
                    scale: 1
                }, {
                    easing: "elasticOut"
                }).start()
            },
            onClickCloseSkill: function(e, t) {
                var i = this;
                null != e && 0 == this.limitClick.clickTime() || (this.skillNode.setScale(1, 1), cc.tween(this.skillNode).to(.2, {
                    scale: 0
                }).call(function() {
                    i.skillNode.active = !1, null != t && t()
                }).start())
            },
            onClickRefresh: function() {
                var e = this;
                if (0 != this.limitClick.clickTime()) {
                    if (this.currentCoin < this.refreshCoin) return this.onClickCloseSkill(null, null), void this.showTip();
                    this.currentCoin -= this.refreshCoin, this.coinLabel.string = "" + this.currentCoin, this.getAds(), this.onClickCloseSkill(null, function() {
                        e.preloadHoneyNum(!1), !1 === e.isMute && (0 == e.isGameSnacks || 1 == e.isGameSnacks && GAMESNACKS.isAudioEnabled()) && setTimeout(function() {
                            e.skillAudio_1.play(), e.skillAudio_1.volume = .5
                        }, 400)
                    })
                }
            },
            onClickRemoveOne: function() {
                var e = this;
                if (0 != this.limitClick.clickTime()) {
                    if (this.currentCoin < this.remove1Coin) return this.onClickCloseSkill(null, null), void this.showTip();
                    this.currentCoin -= this.remove1Coin, this.coinLabel.string = "" + this.currentCoin, this.getAds(), this.onClickCloseSkill(null, function() {
                        var t = e.getHoneyGrids();
                        if (0 !== t.length) {
                            var i = t[Math.floor(Math.random() * t.length)];
                            i.honey.getComponent("Honey").hide(), i.honey = null, i.num = 0, 0 === (t = e.getHoneyGrids()).length && e.createRandomGrids(5), !1 === e.isMute && (0 == e.isGameSnacks || 1 == e.isGameSnacks && GAMESNACKS.isAudioEnabled()) && setTimeout(function() {
                                e.skillAudio_23.volume = .5, e.skillAudio_23.play()
                            }, 300)
                        }
                    })
                }
            },
            onClickRemoveFive: function() {
                var e = this;
                if (0 != this.limitClick.clickTime()) {
                    if (this.currentCoin < this.remove5Coin) return this.onClickCloseSkill(null, null), void this.showTip();
                    this.currentCoin -= this.remove5Coin, this.coinLabel.string = "" + this.currentCoin, this.getAds(), this.onClickCloseSkill(null, function() {
                        var t = e.getHoneyGrids();
                        if (0 !== t.length) {
                            for (var i = t.length < 5 ? t.length : 5; i > 0;) {
                                var n = (t = e.getHoneyGrids())[Math.floor(Math.random() * t.length)];
                                n.honey.getComponent("Honey").hide(), n.honey = null, n.num = 0, i--
                            }
                            0 === (t = e.getHoneyGrids()).length && e.createRandomGrids(5), !1 === e.isMute && (0 == e.isGameSnacks || 1 == e.isGameSnacks && GAMESNACKS.isAudioEnabled()) && setTimeout(function() {
                                e.skillAudio_23.volume = .5, e.skillAudio_23.play()
                            }, 300)
                        }
                    })
                }
            },
            onClickRemoveSameColor: function() {
                if (0 != this.limitClick.clickTime()) {
                    if (this.currentCoin < this.removeColorCoin) return this.onClickCloseSkill(null, null), void this.showTip();
                    this.currentCoin -= this.removeColorCoin, this.coinLabel.string = "" + this.currentCoin, this.getAds(), this.isRemoving = !0, this.onClickCloseSkill(null), this.addOpacity = !0, this.skillTip.opacity = 0, this.skillTip.active = !0
                }
            },
            removeSameColor: function(e) {
                this.skillTip.active = !1;
                for (var t = this.getSameColorGrids(e), i = 0; i < t.length; i++) {
                    var n = t[i];
                    n.honey.getComponent("Honey").hide(), n.honey = null, n.num = 0
                }
                this.isRemoving = !1, 0 === (t = this.getHoneyGrids()).length && this.createRandomGrids(5), !1 === this.isMute && (0 == this.isGameSnacks || 1 == this.isGameSnacks && GAMESNACKS.isAudioEnabled()) && this.skillAudio_4.play()
            },
            getSameColorGrids: function(e) {
                for (var t = [], i = 0; i < this.gridList.length; i++) {
                    var n = this.gridList[i];
                    n.num === e.num && t.push(n)
                }
                return t
            },
            getHoneyGrids: function() {
                for (var e = [], t = 0; t < this.gridList.length; t++) {
                    var i = this.gridList[t];
                    null != i.honey && e.push(i)
                }
                return e
            },
            preloadHoneyNum: function(e) {
                var t = this;
                this.randomHoneyNumList = [];
                for (var i = 0; i < 5; i++) {
                    var n = this.randomNumberList[Math.floor(Math.random() * this.randomNumberList.length)];
                    this.randomHoneyNumList.push(n)
                }
                if (e)
                    for (var o = function(e) {
                            setTimeout(function() {
                                t.honeyNumList[e].getComponent("Honey").setLabel(t.randomHoneyNumList[e]), cc.tween(t.honeyNumList[e]).to(.5, {
                                    scale: 1
                                }, {
                                    easing: "elasticOut"
                                }).start()
                            }, 50 * e)
                        }, s = 0; s < 5; s++) o(s);
                else
                    for (var r = function(e) {
                            cc.tween(t.honeyNumList[e]).to(.5, {
                                scale: 0
                            }, {
                                easing: "elasticIn"
                            }).call(function() {
                                setTimeout(function() {
                                    t.honeyNumList[e].getComponent("Honey").setLabel(t.randomHoneyNumList[e]), cc.tween(t.honeyNumList[e]).to(.5, {
                                        scale: 1
                                    }, {
                                        easing: "elasticOut"
                                    }).start()
                                }, 50 * e)
                            }).start()
                        }, a = 0; a < 5; a++) r(a)
            },
            restarGameCallback: function() {
                var e = this;
                cc.tween(this.gameOverNode).to(1, {
                    scale: 0
                }, {
                    easing: "elasticIn"
                }).call(function() {
                    e.gameOverNode.active = !1;
                    for (var t = 0; t < e.gridList.length; t++) {
                        var i = e.gridList[t];
                        e.honeyPool.push(i.honey), i.honey.parent = null, i.honey = null, i.num = 0
                    }
                    e.gameOverNode.active = !1, e.currentScore = 0, e.scoreLabel.string = LocalizationHelper.getText("label_text.score") + ": " + e.currentScore, e.gameOverScoreLabel.string = e.currentScore;
                    for (var n = 0; n < 5; n++) e.honeyNumList[n].setScale(0, 0);
                    e.gridsBg.active = !0, e.container.active = !0, e.gridsBg.setScale(0, 0), cc.tween(e.gridsBg).to(1, {
                        scale: s.scale
                    }, {
                        easing: "elasticOut"
                    }).call(function() {
                        e.preloadHoneyNum(!0), e.createRandomGrids(10)
                    }).start(), e.showAdFn = null, e.getAds()
                }).start(), this.isRemoving = !1, this.tip.active = !1, this.tip.opacity = 255, this.isShowTip = !1, this.tip.setScale(0, 0), this.tip.setPosition(0, 0), !1 === this.isMute && (0 == this.isGameSnacks || 1 == this.isGameSnacks && GAMESNACKS.isAudioEnabled()) && (this.node.getComponent("cc.AudioSource").volume = .5, this.node.getComponent("cc.AudioSource").play(), this.node.getComponent("cc.AudioSource").loop = !0)
            },
            restart: function() {
                var e = this;
                1 == this.isGameSnacks ? this.restarGameCallback() : n.showAds("reward", !0, function(t) {
                    e.loadingNode.active = !1;
                    var i = new Object;
                    i.adType = "Reward", i.gameName = n.getAppName(), i.gameFeature = "rewardAD_rePlay", i.weblinkSource = n.getWeblinkSource(), t ? n.gtaPushEvent("AdShowSuccess", i) : n.gtaPushEvent("AdShowFail", i), t && e.restarGameCallback()
                })
            },
            initGrids: function() {
                this.grids = [];
                var e, t, i = s.maxHiveNum + 4 - 1,
                    n = -3 * s.size.height / 2,
                    o = 0;
                this.gridList = [];
                for (var r = 0; r < s.maxHiveNum; r++) {
                    r <= 3 ? (e = 4 + r, t = n - r * s.size.height / 2) : (e = i - r, t = (r - 4) * s.size.height / 2 - 238), this.grids[r] = [];
                    for (var a = 0; a < e; a++) {
                        this.grids[r][a] = {
                            row: r,
                            col: a,
                            pos: cc.v2(t + a * s.size.height, 265 - r * s.size.width),
                            index: o,
                            honey: null,
                            num: 0
                        };
                        var c = cc.instantiate(this.gridPrefab);
                        c.parent = this.container, c.setPosition(this.grids[r][a].pos), c.getComponent("Grid").init(this.grids[r][a], this), o++, this.gridList.push(this.grids[r][a])
                    }
                }
            },
            getList: function(e) {
                for (var t = [], i = 10 === e ? this._isTeach ? [1, 2, 4, 8] : this.randomNumberList.concat([]) : this.randomHoneyNumList.concat([]), n = (i[[Math.floor(Math.random() * i.length)]], 0); n < e; n++) t[n] = i[[Math.floor(Math.random() * i.length)]];
                return t
            },
            createRandomGrids: function(e) {
                var t, i = this;
                this.previousDeleteGrids = null;
                var n = this.getNullGrids(),
                    o = n.length > e ? e : n.length;
                this.checkCount = o, this.currentCheckCount = 0;
                for (var s = this.getList(e), r = function(e) {
                        var o = s[e];
                        t = i.honeyPool.length > 0 ? i.honeyPool.pop() : cc.instantiate(i.honeyPrefab);
                        var r = (n = i.getNullGrids())[Math.floor(Math.random() * n.length)];
                        r.num = o, r.honey = t, t.getComponent("Honey").setParent(i), t.getComponent("Honey").show(i.container, r), setTimeout(function() {
                            i.checkMerge(r)
                        }, 1)
                    }, a = 0; a < o; a++) r(a);
                5 === e && this.preloadHoneyNum(!1)
            },
            checkMerge: function(e) {
                this.previousDeleteGrids && this.previousDeleteGrids.indexOf(e) >= 0 ? (this.currentCheckCount++, this.currentCheckCount >= this.checkCount && (0 === this.getNullGrids().length ? this.gameOver() : this.startTutorial())) : (this.previousDeleteGrids = this.getGroup(e), this.previousDeleteGrids.length >= 4 ? (this.isMoving = !0, this.mergeHoney(e, this.previousDeleteGrids)) : (this.currentCheckCount++, this.currentCheckCount >= this.checkCount && (0 === this.getNullGrids().length ? this.gameOver() : this.startTutorial())))
            },
            gameOver: function() {
                this.gameOverNode.active = !0, this.gameOverNode.setScale(0, 0), cc.tween(this.gameOverNode).to(1, {
                    scale: 1
                }, {
                    easing: "elasticOut"
                }).start(), !1 === this.isMute && (0 == this.isGameSnacks || 1 == this.isGameSnacks && GAMESNACKS.isAudioEnabled()) && (this.node.getComponent("cc.AudioSource").stop(), this.endAudio.volume = .5, this.endAudio.play()), 1 == this.isGameSnacks && GAMESNACKS.gameOver()
            },
            getNullGrids: function() {
                for (var e = [], t = 0; t < this.gridList.length; t++) null == this.gridList[t].honey && e.push(this.gridList[t]);
                return e
            },
            startMove: function(e) {
                this.currentMoveGrid = e, this.showToturial()
            },
            showToturial: function() {
                this._isTeach && this.currentMoveGrid && (!this._bestList || this._bestList.length <= 0 || (this._endGrid && this._endGrid.grid && this._endGrid.grid.stopHight(), this._endGrid = this._bestList[this._bestList.length - 1], this._endGrid.grid.startHight(), this.playFingerAnimation(!0, this._endGrid.grid.node)))
            },
            playFingerAnimation: function(e, t) {
                var i = this;
                if (void 0 === e && (e = !1), this.fingerNode.parent.active = e, e) {
                    var n = t.parent.convertToWorldSpaceAR(t.position),
                        o = this.fingerNode.parent.parent.convertToNodeSpaceAR(n);
                    this.fingerNode.getComponent(cc.Animation).pause(), cc.tween(this.fingerNode.parent).to(.2, {
                        position: cc.v2(o.x, o.y)
                    }).call(function() {
                        i.fingerNode.getComponent(cc.Animation).resume()
                    }).start()
                }
            },
            endMove: function(e) {
                if (!(this._isTeach && e && e.honey && e.honey.group == o.default)) {
                    if (this.playFingerAnimation(!1), this.currentMoveGrid) {
                        if (this.honey = this.currentMoveGrid.honey, this.path = this.getPath(this.currentMoveGrid, e), null == this.path) return void this.restoreHoney();
                        this.isMoving = !0, this.currentMoveGrid.honey = null, e.honey = this.honey, e.num = this.currentMoveGrid.num, this.currentMoveGrid.num = 0;
                        var t, i = cc.callFunc(function() {
                                !1 === this.isMute && (0 == this.isGameSnacks || 1 == this.isGameSnacks && GAMESNACKS.isAudioEnabled()) && (this.moveAudio.volume = .5, this.moveAudio.play());
                                var t = this.getGroup(e);
                                t.length >= 4 ? this.mergeHoney(e, t) : (this.createRandomGrids(5), this.isMoving = !1, this._endGrid && this._endGrid.grid && this._endGrid.grid.stopHight(), this.honey.group = o.default)
                            }, this),
                            n = [];
                        if (this.path.length > 1) {
                            for (var s = 0; s < this.path.length; s++) {
                                var r = this.path[s].pos,
                                    a = cc.moveTo(.05, cc.v2(r.x, r.y));
                                n.push(a)
                            }
                            n.push(i), t = cc.sequence(n), this.honey.runAction(t)
                        } else n = [cc.moveTo(.05, cc.v2(this.path[0].pos.x, this.path[0].pos.y)), i], t = cc.sequence(n), this.honey.runAction(t);
                        this.currentMoveGrid.grid.stopHight(), this.currentMoveGrid = null
                    }
                    this.getAds()
                }
            },
            restoreHoney: function() {
                null != this.currentMoveGrid && this.currentMoveGrid.grid.stopHight()
            },
            mergeHoney: function(e, t) {
                var i = this;
                this._megerNumber++;
                var n = 4 * e.num;
                e.mergeCount = t.length - 1;
                for (var r = 0; r < t.length; r++) {
                    var a = t[r];
                    a != e && (cc.tween(a.honey).to(.5, {
                        position: cc.v2(e.pos.x, e.pos.y)
                    }, {
                        easing: "elasticIn"
                    }).call(function(t) {
                        e.mergeCount--, t.parent = null, i.honeyPool.push(t), e.mergeCount <= 0 && cc.tween(e.honey).to(.8, {
                            scale: 0
                        }, {
                            easing: "elasticIn"
                        }).call(function() {
                            e.num = n, e.honey.getComponent("Honey").setLabel(n), e.honey.group = o.default, i._endGrid && i._endGrid.grid && i._endGrid.grid.stopHight(), !1 === i.isMute && (0 == i.isGameSnacks || 1 == i.isGameSnacks && GAMESNACKS.isAudioEnabled()) && (i.mergeAudio.volume = .5, i.mergeAudio.play()), cc.tween(e.honey).to(.8, {
                                scale: s.scale
                            }, {
                                easing: "elasticOut"
                            }).call(function() {
                                i.isMoving = !1, i.previousDeleteGrids = null, i.checkMerge(e), i._isTeach && i._megerNumber >= 2 && i.stopTutorial()
                            }).start()
                        }).start()
                    }).start(), a.honey = null, a.num = 0)
                }
                this.currentCoin++, this.currentScore += n, this.currentScore > this.highestScore && (cc.sys.localStorage.setItem("highestScore", this.currentScore), this.highestScoreLabel.string = this.highestScoreLabel1.string = "" + this.currentScore), this.coinLabel.string = "" + this.currentCoin, this.scoreLabel.string = LocalizationHelper.getText("label_text.score") + ": " + this.currentScore, this.gameOverScoreLabel.string = this.currentScore, 1 == this.isGameSnacks && GAMESNACKS.sendScore(this.currentScore)
            },
            getPath: function(e, t) {
                for (var i = 0; i < this.gridList.length; i++) this.gridList[i].parentGrid = null;
                var n;
                for (this.openList = [e], this.closeList = [];;) {
                    var o = this.getMinNode(e, t);
                    this.closeList.push(o), n = this.openList.indexOf(o), this.openList.splice(n, 1);
                    var s = this.getRoundNode(o);
                    if (this.openList = this.openList.concat(s), o == t)
                        for (var r = o, a = [];;) {
                            if (!r.parentGrid) return a.reverse();
                            a.push(r), r = r.parentGrid
                        }
                    if (0 === this.openList.length) return null
                }
            },
            filterGrid: function(e) {
                var t = this.openList.indexOf(e),
                    i = this.closeList.indexOf(e);
                return t < 0 && i < 0
            },
            getRoundNode: function(e, t) {
                var i = e.row,
                    n = e.col,
                    o = i > 0 ? this.grids[i - 1] : null,
                    s = this.grids[i],
                    r = i < 8 ? this.grids[i + 1] : null,
                    a = [];
                return s && (n > 0 && (t || null == s[n - 1].honey && this.filterGrid(s[n - 1])) && (1 != t && (s[n - 1].parentGrid = e), a.push(s[n - 1])), n < s.length - 1 && (t || null == s[n + 1].honey && this.filterGrid(s[n + 1])) && (1 != t && (s[n + 1].parentGrid = e), a.push(s[n + 1]))), o && (o.length > this.grids[i].length ? (t || null == o[n].honey && this.filterGrid(o[n])) && (1 != t && (o[n].parentGrid = e), a.push(o[n])) : n > 0 && (t || null == o[n - 1].honey && this.filterGrid(o[n - 1])) && (1 != t && (o[n - 1].parentGrid = e), a.push(o[n - 1])), o.length > this.grids[i].length ? (t || null == o[n + 1].honey && this.filterGrid(o[n + 1])) && (1 != t && (o[n + 1].parentGrid = e), a.push(o[n + 1])) : n < this.grids[i].length - 1 && (t || null == o[n].honey && this.filterGrid(o[n])) && (1 != t && (o[n].parentGrid = e), a.push(o[n]))), r && (r.length > this.grids[i].length ? (t || null == r[n].honey && this.filterGrid(r[n])) && (1 != t && (r[n].parentGrid = e), a.push(r[n])) : n > 0 && (t || null == r[n - 1].honey && this.filterGrid(r[n - 1])) && (1 != t && (r[n - 1].parentGrid = e), a.push(r[n - 1])), r.length > this.grids[i].length ? (t || null == r[n + 1].honey && this.filterGrid(r[n + 1])) && (1 != t && (r[n + 1].parentGrid = e), a.push(r[n + 1])) : n < this.grids[i].length - 1 && (t || null == r[n].honey && this.filterGrid(r[n])) && (1 != t && (r[n].parentGrid = e), a.push(r[n]))), a
            },
            getMinNode: function(e, t) {
                var i = this.openList[0],
                    n = this.getValue(e, t, i);
                i.pathValue = n;
                for (var o = 1; o < this.openList.length; o++) {
                    var s = this.getValue(e, t, this.openList[o]);
                    this.openList[o].pathValue = s, s < n && (i = this.openList[o], n = s)
                }
                return i
            },
            getValue: function(e, t, i) {
                return this.getDis(e.pos, i.pos) + this.getDis(i.pos, t.pos)
            },
            getDis: function(e, t) {
                var i = t.x - e.x,
                    n = t.y - e.y;
                return Math.sqrt(i * i + n * n)
            },
            getGroup: function(e) {
                for (var t, i = e, n = [], o = [e];;) {
                    t = this.getRoundNode(i, !0);
                    for (var s = 0; s < t.length; s++) t[s].num === e.num && n.indexOf(t[s]) < 0 && o.indexOf(t[s]) < 0 && (n.push(t[s]), o.indexOf(t[s]) < 0 && o.push(t[s]));
                    if (0 === n.length) return e.getGroup = o, o;
                    i = n.pop()
                }
                return null
            },
            getConfig: function() {
                return s
            },
            update: function() {
                !1 !== this.skillTip.active && Date.now() - this.currentTimer >= 100 && (this.currentTimer = Date.now(), !0 === this.addOpacity ? this.skillTip.opacity += 20 : this.skillTip.opacity -= 20, this.skillTip.opacity >= 255 ? this.addOpacity = !1 : this.skillTip.opacity <= 0 && (this.addOpacity = !0))
            }
        }), cc._RF.pop()
    }, {
        h5ad: 1,
        utils: "utils"
    }],
    NumComponent: [function(e, t) {
        "use strict";
        cc._RF.push(t, "36b58uqOPROH7GPbzhscI7Q", "NumComponent"), cc.Class({
            extends: cc.Component,
            properties: {
                numList: [cc.Node]
            },
            start: function() {},
            setContent: function(e) {
                for (var t = 0; t < this.numList.length; t++) this.numList[t].active = !1;
                this.numList[e].active = !0
            }
        }), cc._RF.pop()
    }, {}],
    NumList: [function(e, t) {
        "use strict";
        cc._RF.push(t, "cc492NrMmNPhLr7kAj2Pxw0", "NumList"), cc.Class({
            extends: cc.Component,
            properties: {
                numList: [],
                numPrefab: cc.Prefab
            },
            start: function() {},
            setNum: function(e) {
                for (var t = 0; t < this.numList.length; t++) this.numList[t].active = !1;
                for (var i = ("" + e).split(""), n = 0; n < i.length; n++)
                    if (n < this.numList.length) this.numList[n].active = !0, this.numList[n].getComponent("NumComponent").setContent(i[n]);
                    else {
                        var o = cc.instantiate(this.numPrefab);
                        o.parent = this.node, o.getComponent("NumComponent").setContent(i[n]), this.numList.push(o)
                    }
                switch (i.length) {
                    case 3:
                        this.node.setScale(.9, .9);
                        break;
                    case 4:
                        this.node.setScale(.6, .6);
                        break;
                    case 5:
                        this.node.setScale(.45, .45);
                        break;
                    case 6:
                        this.node.setScale(.4, .4);
                        break;
                    default:
                        this.node.setScale(1, 1)
                }
                i.length >= 4 || i.length
            }
        }), cc._RF.pop()
    }, {}],
    SpriteFrameSet: [function(e, t) {
        "use strict";
        cc._RF.push(t, "ecbd3Ze139EO6Y/mdovRqSS", "SpriteFrameSet");
        var i = cc.Class({
            name: "SpriteFrameSet",
            properties: {
                language: "",
                spriteFrame: cc.SpriteFrame
            }
        });
        t.exports = i, cc._RF.pop()
    }, {}],
    loading: [function(e, t) {
        "use strict";
        cc._RF.push(t, "34e7aFW/uVFVIfXycZW6RWT", "loading"), cc.Class({
            extends: cc.Component,
            properties: {
                cycleIcon: {
                    default: null,
                    type: cc.Node
                },
                heartIcon: {
                    default: null,
                    type: cc.Node
                },
                _timeout: null
            },
            onEnable: function() {
                if (this.cycleIcon) {
                    var e = this;
                    this.cycleIcon.runAction(cc.repeatForever(cc.sequence(cc.callFunc(function() {
                        e.cycleIcon.angle -= 20
                    }), cc.delayTime(.05))))
                }
                this.heartIcon && this.heartIcon.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(.3, 0, 1), cc.delayTime(.2), cc.scaleTo(.3, 1, 1), cc.delayTime(.2))))
            },
            startCountDown: function(e, t) {
                clearTimeout(this._timeout), this._timeout = setTimeout(function() {
                    e && e(), Global.panel.closeLoading()
                }, t)
            },
            set: function(e, t) {
                this[e] = t
            },
            get: function(e) {
                return this[e]
            }
        }), cc._RF.pop()
    }, {}],
    "polyglot.min": [function(e, t, i) {
        "use strict";
        cc._RF.push(t, "0c57bENkHNHF5R1+cLnLXbj", "polyglot.min"),
            function(e, n) {
                "function" == typeof define && define.amd ? define([], function() {
                    return n(e)
                }) : "object" == typeof i ? t.exports = n(e) : e.Polyglot = n(e)
            }(void 0, function(e) {
                function t(e) {
                    e = e || {}, this.phrases = {}, this.extend(e.phrases || {}), this.currentLocale = e.locale || "en", this.allowMissing = !!e.allowMissing, this.warn = e.warn || c
                }

                function i(e) {
                    var t, i, n, o = {};
                    for (t in e)
                        if (e.hasOwnProperty(t))
                            for (n in i = e[t]) o[i[n]] = t;
                    return o
                }

                function n(e) {
                    return e.replace(/^\s+|\s+$/g, "")
                }

                function o(e, t, i) {
                    var o;
                    return null != i && e ? n((o = e.split(h))[r(t, i)] || o[0]) : e
                }

                function s(e) {
                    var t = i(d);
                    return t[e] || t.en
                }

                function r(e, t) {
                    return u[s(e)](t)
                }

                function a(e, t) {
                    for (var i in t) "_" !== i && t.hasOwnProperty(i) && (e = e.replace(new RegExp("%\\{" + i + "\\}", "g"), t[i]));
                    return e
                }

                function c(t) {
                    e.console && e.console.warn && e.console.warn("WARNING: " + t)
                }

                function l(e) {
                    var t = {};
                    for (var i in e) t[i] = e[i];
                    return t
                }
                t.VERSION = "0.4.3", t.prototype.locale = function(e) {
                    return e && (this.currentLocale = e), this.currentLocale
                }, t.prototype.extend = function(e, t) {
                    var i;
                    for (var n in e) e.hasOwnProperty(n) && (i = e[n], t && (n = t + "." + n), "object" == typeof i ? this.extend(i, n) : this.phrases[n] = i)
                }, t.prototype.clear = function() {
                    this.phrases = {}
                }, t.prototype.replace = function(e) {
                    this.clear(), this.extend(e)
                }, t.prototype.t = function(e, t) {
                    var i, n;
                    return "number" == typeof(t = null == t ? {} : t) && (t = {
                        smart_count: t
                    }), "string" == typeof this.phrases[e] ? i = this.phrases[e] : "string" == typeof t._ ? i = t._ : this.allowMissing ? i = e : (this.warn('Missing translation for key: "' + e + '"'), n = e), "string" == typeof i && (t = l(t), n = a(n = o(i, this.currentLocale, t.smart_count), t)), n
                }, t.prototype.has = function(e) {
                    return e in this.phrases
                };
                var h = "||||",
                    u = {
                        chinese: function() {
                            return 0
                        },
                        german: function(e) {
                            return 1 !== e ? 1 : 0
                        },
                        french: function(e) {
                            return e > 1 ? 1 : 0
                        },
                        russian: function(e) {
                            return e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2
                        },
                        czech: function(e) {
                            return 1 === e ? 0 : e >= 2 && e <= 4 ? 1 : 2
                        },
                        polish: function(e) {
                            return 1 === e ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2
                        },
                        icelandic: function(e) {
                            return e % 10 != 1 || e % 100 == 11 ? 1 : 0
                        }
                    },
                    d = {
                        chinese: ["fa", "id", "ja", "ko", "lo", "ms", "th", "tr", "zh"],
                        german: ["da", "de", "en", "es", "fi", "el", "he", "hu", "it", "nl", "no", "pt", "sv"],
                        french: ["fr", "tl", "pt-br"],
                        russian: ["hr", "ru"],
                        czech: ["cs"],
                        polish: ["pl"],
                        icelandic: ["is"]
                    };
                return t
            }), cc._RF.pop()
    }, {}],
    utils: [function(e, t) {
        "use strict";
        cc._RF.push(t, "82ffeyVbHNG26cEBEzkWINa", "utils");
        var i = e("h5ad");
        t.exports.showAds = function(e, t, n) {
            var o = new Object;
            o.type = e, o.beforeBreak = function() {
                console.log("beforeBreak"), t && (cc.director.pause(), cc.audioEngine.pauseAll())
            }, o.afterBreak = function() {
                console.log("afterBreak"), t && (cc.director.resume(), cc.audioEngine.resumeAll()), "reward" != e && n && n(!0)
            }, "reward" == e && (o.beforeReward = function(e) {
                console.log("beforeReward"), e()
            }), o.adDismissed = function() {
                console.log("adDismissed"), n && n(!1)
            }, "reward" == e && (o.adViewed = function() {
                console.log("adViewed"), n && n(!0)
            }), o.noBreak = function() {
                console.log("noBreak"), t && (cc.director.resume(), cc.audioEngine.resumeAll()), n && n(!0)
            }, i.adBreak(o)
        }, t.exports.onMute = function() {
            i.onMute()
        }, t.exports.onUnmute = function() {
            i.onUnmute()
        }, t.exports.getResourceUrl = function(e) {
            var t = cc.resources.getInfoWithPath(e),
                i = t.uuid;
            return t.nativeVer && (i += "." + t.nativeVer), "./assets/resources/native/" + i.substr(0, 2) + "/" + i + ".png"
        }, t.exports.gtaInit = function(e, t) {
            console.log("init:", e + " ** " + t);
            var i = {
                gameId: e,
                version: "1.0.0",
                debugLog: !0,
                amplitude: {
                    apiKey: t,
                    debugLog: !0
                }
            };
            gcTurboAnalytics.init(i)
        }, t.exports.gtaSendBaseUserProperties = function() {
            var e = new Object;
            e.version = "1.0.0", gcTurboAnalytics.setUserProperties(e)
        }, t.exports.gtaSetUserProperties = function(e) {
            gcTurboAnalytics.setUserProperties(e)
        }, t.exports.gtaPushEvent = function(e, t) {
            gcTurboAnalytics.pushEvent(e, t)
        }, t.exports.getAppName = function() {
            return "BeeConnect"
        }, t.exports.getWeblinkSource = function() {
            return document ? document.referrer || document.URL : "Unknown"
        }, t.exports.deepClone = function(e) {
            var t, i = function(e) {
                    return null === e ? "Null" : void 0 === e ? "Undefined" : Object.prototype.toString.call(e).slice(8, -1)
                },
                n = i(e);
            if ("Object" === n) t = {};
            else {
                if ("Array" !== n) return e;
                t = []
            }
            for (var o in e) {
                var s = e[o];
                "Object" == i(s) ? t[o] = arguments.callee(s) : "Array" == i(s) ? t[o] = arguments.callee(s) : t[o] = e[o]
            }
            return t
        }, cc._RF.pop()
    }, {
        h5ad: 1
    }]
}, {}, ["ComboBox", "ComboBoxItem", "Grid", "Honey", "LimitClick", "LocalizationHelper", "MainGame", "NumComponent", "NumList", "loading", "utils", "LanguageData", "LocalizedLabel", "LocalizedSprite", "SpriteFrameSet", "polyglot.min"]);