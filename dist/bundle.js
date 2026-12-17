(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-CXkn6l/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-CXkn6l/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/howler/dist/howler.js
  var require_howler = __commonJS({
    "../home/sandbox/node_modules/howler/dist/howler.js"(exports) {
      (function() {
        "use strict";
        var HowlerGlobal2 = function() {
          this.init();
        };
        HowlerGlobal2.prototype = {
          /**
           * Initialize the global Howler object.
           * @return {Howler}
           */
          init: function() {
            var self = this || Howler3;
            self._counter = 1e3;
            self._html5AudioPool = [];
            self.html5PoolSize = 10;
            self._codecs = {};
            self._howls = [];
            self._muted = false;
            self._volume = 1;
            self._canPlayEvent = "canplaythrough";
            self._navigator = typeof window !== "undefined" && window.navigator ? window.navigator : null;
            self.masterGain = null;
            self.noAudio = false;
            self.usingWebAudio = true;
            self.autoSuspend = true;
            self.ctx = null;
            self.autoUnlock = true;
            self._setup();
            return self;
          },
          /**
           * Get/set the global volume for all sounds.
           * @param  {Float} vol Volume from 0.0 to 1.0.
           * @return {Howler/Float}     Returns self or current volume.
           */
          volume: function(vol) {
            var self = this || Howler3;
            vol = parseFloat(vol);
            if (!self.ctx) {
              setupAudioContext();
            }
            if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
              self._volume = vol;
              if (self._muted) {
                return self;
              }
              if (self.usingWebAudio) {
                self.masterGain.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
              }
              for (var i = 0; i < self._howls.length; i++) {
                if (!self._howls[i]._webAudio) {
                  var ids = self._howls[i]._getSoundIds();
                  for (var j = 0; j < ids.length; j++) {
                    var sound = self._howls[i]._soundById(ids[j]);
                    if (sound && sound._node) {
                      sound._node.volume = sound._volume * vol;
                    }
                  }
                }
              }
              return self;
            }
            return self._volume;
          },
          /**
           * Handle muting and unmuting globally.
           * @param  {Boolean} muted Is muted or not.
           */
          mute: function(muted) {
            var self = this || Howler3;
            if (!self.ctx) {
              setupAudioContext();
            }
            self._muted = muted;
            if (self.usingWebAudio) {
              self.masterGain.gain.setValueAtTime(muted ? 0 : self._volume, Howler3.ctx.currentTime);
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node) {
                    sound._node.muted = muted ? true : sound._muted;
                  }
                }
              }
            }
            return self;
          },
          /**
           * Handle stopping all sounds globally.
           */
          stop: function() {
            var self = this || Howler3;
            for (var i = 0; i < self._howls.length; i++) {
              self._howls[i].stop();
            }
            return self;
          },
          /**
           * Unload and destroy all currently loaded Howl objects.
           * @return {Howler}
           */
          unload: function() {
            var self = this || Howler3;
            for (var i = self._howls.length - 1; i >= 0; i--) {
              self._howls[i].unload();
            }
            if (self.usingWebAudio && self.ctx && typeof self.ctx.close !== "undefined") {
              self.ctx.close();
              self.ctx = null;
              setupAudioContext();
            }
            return self;
          },
          /**
           * Check for codec support of specific extension.
           * @param  {String} ext Audio file extention.
           * @return {Boolean}
           */
          codecs: function(ext) {
            return (this || Howler3)._codecs[ext.replace(/^x-/, "")];
          },
          /**
           * Setup various state values for global tracking.
           * @return {Howler}
           */
          _setup: function() {
            var self = this || Howler3;
            self.state = self.ctx ? self.ctx.state || "suspended" : "suspended";
            self._autoSuspend();
            if (!self.usingWebAudio) {
              if (typeof Audio !== "undefined") {
                try {
                  var test = new Audio();
                  if (typeof test.oncanplaythrough === "undefined") {
                    self._canPlayEvent = "canplay";
                  }
                } catch (e) {
                  self.noAudio = true;
                }
              } else {
                self.noAudio = true;
              }
            }
            try {
              var test = new Audio();
              if (test.muted) {
                self.noAudio = true;
              }
            } catch (e) {
            }
            if (!self.noAudio) {
              self._setupCodecs();
            }
            return self;
          },
          /**
           * Check for browser support for various codecs and cache the results.
           * @return {Howler}
           */
          _setupCodecs: function() {
            var self = this || Howler3;
            var audioTest = null;
            try {
              audioTest = typeof Audio !== "undefined" ? new Audio() : null;
            } catch (err) {
              return self;
            }
            if (!audioTest || typeof audioTest.canPlayType !== "function") {
              return self;
            }
            var mpegTest = audioTest.canPlayType("audio/mpeg;").replace(/^no$/, "");
            var ua = self._navigator ? self._navigator.userAgent : "";
            var checkOpera = ua.match(/OPR\/(\d+)/g);
            var isOldOpera = checkOpera && parseInt(checkOpera[0].split("/")[1], 10) < 33;
            var checkSafari = ua.indexOf("Safari") !== -1 && ua.indexOf("Chrome") === -1;
            var safariVersion = ua.match(/Version\/(.*?) /);
            var isOldSafari = checkSafari && safariVersion && parseInt(safariVersion[1], 10) < 15;
            self._codecs = {
              mp3: !!(!isOldOpera && (mpegTest || audioTest.canPlayType("audio/mp3;").replace(/^no$/, ""))),
              mpeg: !!mpegTest,
              opus: !!audioTest.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
              ogg: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
              oga: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
              wav: !!(audioTest.canPlayType('audio/wav; codecs="1"') || audioTest.canPlayType("audio/wav")).replace(/^no$/, ""),
              aac: !!audioTest.canPlayType("audio/aac;").replace(/^no$/, ""),
              caf: !!audioTest.canPlayType("audio/x-caf;").replace(/^no$/, ""),
              m4a: !!(audioTest.canPlayType("audio/x-m4a;") || audioTest.canPlayType("audio/m4a;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
              m4b: !!(audioTest.canPlayType("audio/x-m4b;") || audioTest.canPlayType("audio/m4b;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
              mp4: !!(audioTest.canPlayType("audio/x-mp4;") || audioTest.canPlayType("audio/mp4;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
              weba: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
              webm: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
              dolby: !!audioTest.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
              flac: !!(audioTest.canPlayType("audio/x-flac;") || audioTest.canPlayType("audio/flac;")).replace(/^no$/, "")
            };
            return self;
          },
          /**
           * Some browsers/devices will only allow audio to be played after a user interaction.
           * Attempt to automatically unlock audio on the first user interaction.
           * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
           * @return {Howler}
           */
          _unlockAudio: function() {
            var self = this || Howler3;
            if (self._audioUnlocked || !self.ctx) {
              return;
            }
            self._audioUnlocked = false;
            self.autoUnlock = false;
            if (!self._mobileUnloaded && self.ctx.sampleRate !== 44100) {
              self._mobileUnloaded = true;
              self.unload();
            }
            self._scratchBuffer = self.ctx.createBuffer(1, 1, 22050);
            var unlock = function(e) {
              while (self._html5AudioPool.length < self.html5PoolSize) {
                try {
                  var audioNode = new Audio();
                  audioNode._unlocked = true;
                  self._releaseHtml5Audio(audioNode);
                } catch (e2) {
                  self.noAudio = true;
                  break;
                }
              }
              for (var i = 0; i < self._howls.length; i++) {
                if (!self._howls[i]._webAudio) {
                  var ids = self._howls[i]._getSoundIds();
                  for (var j = 0; j < ids.length; j++) {
                    var sound = self._howls[i]._soundById(ids[j]);
                    if (sound && sound._node && !sound._node._unlocked) {
                      sound._node._unlocked = true;
                      sound._node.load();
                    }
                  }
                }
              }
              self._autoResume();
              var source = self.ctx.createBufferSource();
              source.buffer = self._scratchBuffer;
              source.connect(self.ctx.destination);
              if (typeof source.start === "undefined") {
                source.noteOn(0);
              } else {
                source.start(0);
              }
              if (typeof self.ctx.resume === "function") {
                self.ctx.resume();
              }
              source.onended = function() {
                source.disconnect(0);
                self._audioUnlocked = true;
                document.removeEventListener("touchstart", unlock, true);
                document.removeEventListener("touchend", unlock, true);
                document.removeEventListener("click", unlock, true);
                document.removeEventListener("keydown", unlock, true);
                for (var i2 = 0; i2 < self._howls.length; i2++) {
                  self._howls[i2]._emit("unlock");
                }
              };
            };
            document.addEventListener("touchstart", unlock, true);
            document.addEventListener("touchend", unlock, true);
            document.addEventListener("click", unlock, true);
            document.addEventListener("keydown", unlock, true);
            return self;
          },
          /**
           * Get an unlocked HTML5 Audio object from the pool. If none are left,
           * return a new Audio object and throw a warning.
           * @return {Audio} HTML5 Audio object.
           */
          _obtainHtml5Audio: function() {
            var self = this || Howler3;
            if (self._html5AudioPool.length) {
              return self._html5AudioPool.pop();
            }
            var testPlay = new Audio().play();
            if (testPlay && typeof Promise !== "undefined" && (testPlay instanceof Promise || typeof testPlay.then === "function")) {
              testPlay.catch(function() {
                console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
              });
            }
            return new Audio();
          },
          /**
           * Return an activated HTML5 Audio object to the pool.
           * @return {Howler}
           */
          _releaseHtml5Audio: function(audio) {
            var self = this || Howler3;
            if (audio._unlocked) {
              self._html5AudioPool.push(audio);
            }
            return self;
          },
          /**
           * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
           * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
           * @return {Howler}
           */
          _autoSuspend: function() {
            var self = this;
            if (!self.autoSuspend || !self.ctx || typeof self.ctx.suspend === "undefined" || !Howler3.usingWebAudio) {
              return;
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (self._howls[i]._webAudio) {
                for (var j = 0; j < self._howls[i]._sounds.length; j++) {
                  if (!self._howls[i]._sounds[j]._paused) {
                    return self;
                  }
                }
              }
            }
            if (self._suspendTimer) {
              clearTimeout(self._suspendTimer);
            }
            self._suspendTimer = setTimeout(function() {
              if (!self.autoSuspend) {
                return;
              }
              self._suspendTimer = null;
              self.state = "suspending";
              var handleSuspension = function() {
                self.state = "suspended";
                if (self._resumeAfterSuspend) {
                  delete self._resumeAfterSuspend;
                  self._autoResume();
                }
              };
              self.ctx.suspend().then(handleSuspension, handleSuspension);
            }, 3e4);
            return self;
          },
          /**
           * Automatically resume the Web Audio AudioContext when a new sound is played.
           * @return {Howler}
           */
          _autoResume: function() {
            var self = this;
            if (!self.ctx || typeof self.ctx.resume === "undefined" || !Howler3.usingWebAudio) {
              return;
            }
            if (self.state === "running" && self.ctx.state !== "interrupted" && self._suspendTimer) {
              clearTimeout(self._suspendTimer);
              self._suspendTimer = null;
            } else if (self.state === "suspended" || self.state === "running" && self.ctx.state === "interrupted") {
              self.ctx.resume().then(function() {
                self.state = "running";
                for (var i = 0; i < self._howls.length; i++) {
                  self._howls[i]._emit("resume");
                }
              });
              if (self._suspendTimer) {
                clearTimeout(self._suspendTimer);
                self._suspendTimer = null;
              }
            } else if (self.state === "suspending") {
              self._resumeAfterSuspend = true;
            }
            return self;
          }
        };
        var Howler3 = new HowlerGlobal2();
        var Howl3 = function(o) {
          var self = this;
          if (!o.src || o.src.length === 0) {
            console.error("An array of source files must be passed with any new Howl.");
            return;
          }
          self.init(o);
        };
        Howl3.prototype = {
          /**
           * Initialize a new Howl group object.
           * @param  {Object} o Passed in properties for this group.
           * @return {Howl}
           */
          init: function(o) {
            var self = this;
            if (!Howler3.ctx) {
              setupAudioContext();
            }
            self._autoplay = o.autoplay || false;
            self._format = typeof o.format !== "string" ? o.format : [o.format];
            self._html5 = o.html5 || false;
            self._muted = o.mute || false;
            self._loop = o.loop || false;
            self._pool = o.pool || 5;
            self._preload = typeof o.preload === "boolean" || o.preload === "metadata" ? o.preload : true;
            self._rate = o.rate || 1;
            self._sprite = o.sprite || {};
            self._src = typeof o.src !== "string" ? o.src : [o.src];
            self._volume = o.volume !== void 0 ? o.volume : 1;
            self._xhr = {
              method: o.xhr && o.xhr.method ? o.xhr.method : "GET",
              headers: o.xhr && o.xhr.headers ? o.xhr.headers : null,
              withCredentials: o.xhr && o.xhr.withCredentials ? o.xhr.withCredentials : false
            };
            self._duration = 0;
            self._state = "unloaded";
            self._sounds = [];
            self._endTimers = {};
            self._queue = [];
            self._playLock = false;
            self._onend = o.onend ? [{ fn: o.onend }] : [];
            self._onfade = o.onfade ? [{ fn: o.onfade }] : [];
            self._onload = o.onload ? [{ fn: o.onload }] : [];
            self._onloaderror = o.onloaderror ? [{ fn: o.onloaderror }] : [];
            self._onplayerror = o.onplayerror ? [{ fn: o.onplayerror }] : [];
            self._onpause = o.onpause ? [{ fn: o.onpause }] : [];
            self._onplay = o.onplay ? [{ fn: o.onplay }] : [];
            self._onstop = o.onstop ? [{ fn: o.onstop }] : [];
            self._onmute = o.onmute ? [{ fn: o.onmute }] : [];
            self._onvolume = o.onvolume ? [{ fn: o.onvolume }] : [];
            self._onrate = o.onrate ? [{ fn: o.onrate }] : [];
            self._onseek = o.onseek ? [{ fn: o.onseek }] : [];
            self._onunlock = o.onunlock ? [{ fn: o.onunlock }] : [];
            self._onresume = [];
            self._webAudio = Howler3.usingWebAudio && !self._html5;
            if (typeof Howler3.ctx !== "undefined" && Howler3.ctx && Howler3.autoUnlock) {
              Howler3._unlockAudio();
            }
            Howler3._howls.push(self);
            if (self._autoplay) {
              self._queue.push({
                event: "play",
                action: function() {
                  self.play();
                }
              });
            }
            if (self._preload && self._preload !== "none") {
              self.load();
            }
            return self;
          },
          /**
           * Load the audio file.
           * @return {Howler}
           */
          load: function() {
            var self = this;
            var url = null;
            if (Howler3.noAudio) {
              self._emit("loaderror", null, "No audio support.");
              return;
            }
            if (typeof self._src === "string") {
              self._src = [self._src];
            }
            for (var i = 0; i < self._src.length; i++) {
              var ext, str;
              if (self._format && self._format[i]) {
                ext = self._format[i];
              } else {
                str = self._src[i];
                if (typeof str !== "string") {
                  self._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue;
                }
                ext = /^data:audio\/([^;,]+);/i.exec(str);
                if (!ext) {
                  ext = /\.([^.]+)$/.exec(str.split("?", 1)[0]);
                }
                if (ext) {
                  ext = ext[1].toLowerCase();
                }
              }
              if (!ext) {
                console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
              }
              if (ext && Howler3.codecs(ext)) {
                url = self._src[i];
                break;
              }
            }
            if (!url) {
              self._emit("loaderror", null, "No codec support for selected audio sources.");
              return;
            }
            self._src = url;
            self._state = "loading";
            if (window.location.protocol === "https:" && url.slice(0, 5) === "http:") {
              self._html5 = true;
              self._webAudio = false;
            }
            new Sound2(self);
            if (self._webAudio) {
              loadBuffer(self);
            }
            return self;
          },
          /**
           * Play a sound or resume previous playback.
           * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
           * @param  {Boolean} internal Internal Use: true prevents event firing.
           * @return {Number}          Sound ID.
           */
          play: function(sprite, internal) {
            var self = this;
            var id = null;
            if (typeof sprite === "number") {
              id = sprite;
              sprite = null;
            } else if (typeof sprite === "string" && self._state === "loaded" && !self._sprite[sprite]) {
              return null;
            } else if (typeof sprite === "undefined") {
              sprite = "__default";
              if (!self._playLock) {
                var num = 0;
                for (var i = 0; i < self._sounds.length; i++) {
                  if (self._sounds[i]._paused && !self._sounds[i]._ended) {
                    num++;
                    id = self._sounds[i]._id;
                  }
                }
                if (num === 1) {
                  sprite = null;
                } else {
                  id = null;
                }
              }
            }
            var sound = id ? self._soundById(id) : self._inactiveSound();
            if (!sound) {
              return null;
            }
            if (id && !sprite) {
              sprite = sound._sprite || "__default";
            }
            if (self._state !== "loaded") {
              sound._sprite = sprite;
              sound._ended = false;
              var soundId = sound._id;
              self._queue.push({
                event: "play",
                action: function() {
                  self.play(soundId);
                }
              });
              return soundId;
            }
            if (id && !sound._paused) {
              if (!internal) {
                self._loadQueue("play");
              }
              return sound._id;
            }
            if (self._webAudio) {
              Howler3._autoResume();
            }
            var seek = Math.max(0, sound._seek > 0 ? sound._seek : self._sprite[sprite][0] / 1e3);
            var duration = Math.max(0, (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3 - seek);
            var timeout = duration * 1e3 / Math.abs(sound._rate);
            var start = self._sprite[sprite][0] / 1e3;
            var stop = (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3;
            sound._sprite = sprite;
            sound._ended = false;
            var setParams = function() {
              sound._paused = false;
              sound._seek = seek;
              sound._start = start;
              sound._stop = stop;
              sound._loop = !!(sound._loop || self._sprite[sprite][2]);
            };
            if (seek >= stop) {
              self._ended(sound);
              return;
            }
            var node = sound._node;
            if (self._webAudio) {
              var playWebAudio = function() {
                self._playLock = false;
                setParams();
                self._refreshBuffer(sound);
                var vol = sound._muted || self._muted ? 0 : sound._volume;
                node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
                sound._playStart = Howler3.ctx.currentTime;
                if (typeof node.bufferSource.start === "undefined") {
                  sound._loop ? node.bufferSource.noteGrainOn(0, seek, 86400) : node.bufferSource.noteGrainOn(0, seek, duration);
                } else {
                  sound._loop ? node.bufferSource.start(0, seek, 86400) : node.bufferSource.start(0, seek, duration);
                }
                if (timeout !== Infinity) {
                  self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
                }
                if (!internal) {
                  setTimeout(function() {
                    self._emit("play", sound._id);
                    self._loadQueue();
                  }, 0);
                }
              };
              if (Howler3.state === "running" && Howler3.ctx.state !== "interrupted") {
                playWebAudio();
              } else {
                self._playLock = true;
                self.once("resume", playWebAudio);
                self._clearTimer(sound._id);
              }
            } else {
              var playHtml5 = function() {
                node.currentTime = seek;
                node.muted = sound._muted || self._muted || Howler3._muted || node.muted;
                node.volume = sound._volume * Howler3.volume();
                node.playbackRate = sound._rate;
                try {
                  var play = node.play();
                  if (play && typeof Promise !== "undefined" && (play instanceof Promise || typeof play.then === "function")) {
                    self._playLock = true;
                    setParams();
                    play.then(function() {
                      self._playLock = false;
                      node._unlocked = true;
                      if (!internal) {
                        self._emit("play", sound._id);
                      } else {
                        self._loadQueue();
                      }
                    }).catch(function() {
                      self._playLock = false;
                      self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                      sound._ended = true;
                      sound._paused = true;
                    });
                  } else if (!internal) {
                    self._playLock = false;
                    setParams();
                    self._emit("play", sound._id);
                  }
                  node.playbackRate = sound._rate;
                  if (node.paused) {
                    self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                    return;
                  }
                  if (sprite !== "__default" || sound._loop) {
                    self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
                  } else {
                    self._endTimers[sound._id] = function() {
                      self._ended(sound);
                      node.removeEventListener("ended", self._endTimers[sound._id], false);
                    };
                    node.addEventListener("ended", self._endTimers[sound._id], false);
                  }
                } catch (err) {
                  self._emit("playerror", sound._id, err);
                }
              };
              if (node.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA") {
                node.src = self._src;
                node.load();
              }
              var loadedNoReadyState = window && window.ejecta || !node.readyState && Howler3._navigator.isCocoonJS;
              if (node.readyState >= 3 || loadedNoReadyState) {
                playHtml5();
              } else {
                self._playLock = true;
                self._state = "loading";
                var listener = function() {
                  self._state = "loaded";
                  playHtml5();
                  node.removeEventListener(Howler3._canPlayEvent, listener, false);
                };
                node.addEventListener(Howler3._canPlayEvent, listener, false);
                self._clearTimer(sound._id);
              }
            }
            return sound._id;
          },
          /**
           * Pause playback and save current position.
           * @param  {Number} id The sound ID (empty to pause all in group).
           * @return {Howl}
           */
          pause: function(id) {
            var self = this;
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "pause",
                action: function() {
                  self.pause(id);
                }
              });
              return self;
            }
            var ids = self._getSoundIds(id);
            for (var i = 0; i < ids.length; i++) {
              self._clearTimer(ids[i]);
              var sound = self._soundById(ids[i]);
              if (sound && !sound._paused) {
                sound._seek = self.seek(ids[i]);
                sound._rateSeek = 0;
                sound._paused = true;
                self._stopFade(ids[i]);
                if (sound._node) {
                  if (self._webAudio) {
                    if (!sound._node.bufferSource) {
                      continue;
                    }
                    if (typeof sound._node.bufferSource.stop === "undefined") {
                      sound._node.bufferSource.noteOff(0);
                    } else {
                      sound._node.bufferSource.stop(0);
                    }
                    self._cleanBuffer(sound._node);
                  } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                    sound._node.pause();
                  }
                }
              }
              if (!arguments[1]) {
                self._emit("pause", sound ? sound._id : null);
              }
            }
            return self;
          },
          /**
           * Stop playback and reset to start.
           * @param  {Number} id The sound ID (empty to stop all in group).
           * @param  {Boolean} internal Internal Use: true prevents event firing.
           * @return {Howl}
           */
          stop: function(id, internal) {
            var self = this;
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "stop",
                action: function() {
                  self.stop(id);
                }
              });
              return self;
            }
            var ids = self._getSoundIds(id);
            for (var i = 0; i < ids.length; i++) {
              self._clearTimer(ids[i]);
              var sound = self._soundById(ids[i]);
              if (sound) {
                sound._seek = sound._start || 0;
                sound._rateSeek = 0;
                sound._paused = true;
                sound._ended = true;
                self._stopFade(ids[i]);
                if (sound._node) {
                  if (self._webAudio) {
                    if (sound._node.bufferSource) {
                      if (typeof sound._node.bufferSource.stop === "undefined") {
                        sound._node.bufferSource.noteOff(0);
                      } else {
                        sound._node.bufferSource.stop(0);
                      }
                      self._cleanBuffer(sound._node);
                    }
                  } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                    sound._node.currentTime = sound._start || 0;
                    sound._node.pause();
                    if (sound._node.duration === Infinity) {
                      self._clearSound(sound._node);
                    }
                  }
                }
                if (!internal) {
                  self._emit("stop", sound._id);
                }
              }
            }
            return self;
          },
          /**
           * Mute/unmute a single sound or all sounds in this Howl group.
           * @param  {Boolean} muted Set to true to mute and false to unmute.
           * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
           * @return {Howl}
           */
          mute: function(muted, id) {
            var self = this;
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "mute",
                action: function() {
                  self.mute(muted, id);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              if (typeof muted === "boolean") {
                self._muted = muted;
              } else {
                return self._muted;
              }
            }
            var ids = self._getSoundIds(id);
            for (var i = 0; i < ids.length; i++) {
              var sound = self._soundById(ids[i]);
              if (sound) {
                sound._muted = muted;
                if (sound._interval) {
                  self._stopFade(sound._id);
                }
                if (self._webAudio && sound._node) {
                  sound._node.gain.setValueAtTime(muted ? 0 : sound._volume, Howler3.ctx.currentTime);
                } else if (sound._node) {
                  sound._node.muted = Howler3._muted ? true : muted;
                }
                self._emit("mute", sound._id);
              }
            }
            return self;
          },
          /**
           * Get/set the volume of this sound or of the Howl group. This method can optionally take 0, 1 or 2 arguments.
           *   volume() -> Returns the group's volume value.
           *   volume(id) -> Returns the sound id's current volume.
           *   volume(vol) -> Sets the volume of all sounds in this Howl group.
           *   volume(vol, id) -> Sets the volume of passed sound id.
           * @return {Howl/Number} Returns self or current volume.
           */
          volume: function() {
            var self = this;
            var args = arguments;
            var vol, id;
            if (args.length === 0) {
              return self._volume;
            } else if (args.length === 1 || args.length === 2 && typeof args[1] === "undefined") {
              var ids = self._getSoundIds();
              var index = ids.indexOf(args[0]);
              if (index >= 0) {
                id = parseInt(args[0], 10);
              } else {
                vol = parseFloat(args[0]);
              }
            } else if (args.length >= 2) {
              vol = parseFloat(args[0]);
              id = parseInt(args[1], 10);
            }
            var sound;
            if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
              if (self._state !== "loaded" || self._playLock) {
                self._queue.push({
                  event: "volume",
                  action: function() {
                    self.volume.apply(self, args);
                  }
                });
                return self;
              }
              if (typeof id === "undefined") {
                self._volume = vol;
              }
              id = self._getSoundIds(id);
              for (var i = 0; i < id.length; i++) {
                sound = self._soundById(id[i]);
                if (sound) {
                  sound._volume = vol;
                  if (!args[2]) {
                    self._stopFade(id[i]);
                  }
                  if (self._webAudio && sound._node && !sound._muted) {
                    sound._node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
                  } else if (sound._node && !sound._muted) {
                    sound._node.volume = vol * Howler3.volume();
                  }
                  self._emit("volume", sound._id);
                }
              }
            } else {
              sound = id ? self._soundById(id) : self._sounds[0];
              return sound ? sound._volume : 0;
            }
            return self;
          },
          /**
           * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
           * @param  {Number} from The value to fade from (0.0 to 1.0).
           * @param  {Number} to   The volume to fade to (0.0 to 1.0).
           * @param  {Number} len  Time in milliseconds to fade.
           * @param  {Number} id   The sound id (omit to fade all sounds).
           * @return {Howl}
           */
          fade: function(from, to, len, id) {
            var self = this;
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "fade",
                action: function() {
                  self.fade(from, to, len, id);
                }
              });
              return self;
            }
            from = Math.min(Math.max(0, parseFloat(from)), 1);
            to = Math.min(Math.max(0, parseFloat(to)), 1);
            len = parseFloat(len);
            self.volume(from, id);
            var ids = self._getSoundIds(id);
            for (var i = 0; i < ids.length; i++) {
              var sound = self._soundById(ids[i]);
              if (sound) {
                if (!id) {
                  self._stopFade(ids[i]);
                }
                if (self._webAudio && !sound._muted) {
                  var currentTime = Howler3.ctx.currentTime;
                  var end = currentTime + len / 1e3;
                  sound._volume = from;
                  sound._node.gain.setValueAtTime(from, currentTime);
                  sound._node.gain.linearRampToValueAtTime(to, end);
                }
                self._startFadeInterval(sound, from, to, len, ids[i], typeof id === "undefined");
              }
            }
            return self;
          },
          /**
           * Starts the internal interval to fade a sound.
           * @param  {Object} sound Reference to sound to fade.
           * @param  {Number} from The value to fade from (0.0 to 1.0).
           * @param  {Number} to   The volume to fade to (0.0 to 1.0).
           * @param  {Number} len  Time in milliseconds to fade.
           * @param  {Number} id   The sound id to fade.
           * @param  {Boolean} isGroup   If true, set the volume on the group.
           */
          _startFadeInterval: function(sound, from, to, len, id, isGroup) {
            var self = this;
            var vol = from;
            var diff = to - from;
            var steps = Math.abs(diff / 0.01);
            var stepLen = Math.max(4, steps > 0 ? len / steps : len);
            var lastTick = Date.now();
            sound._fadeTo = to;
            sound._interval = setInterval(function() {
              var tick = (Date.now() - lastTick) / len;
              lastTick = Date.now();
              vol += diff * tick;
              vol = Math.round(vol * 100) / 100;
              if (diff < 0) {
                vol = Math.max(to, vol);
              } else {
                vol = Math.min(to, vol);
              }
              if (self._webAudio) {
                sound._volume = vol;
              } else {
                self.volume(vol, sound._id, true);
              }
              if (isGroup) {
                self._volume = vol;
              }
              if (to < from && vol <= to || to > from && vol >= to) {
                clearInterval(sound._interval);
                sound._interval = null;
                sound._fadeTo = null;
                self.volume(to, sound._id);
                self._emit("fade", sound._id);
              }
            }, stepLen);
          },
          /**
           * Internal method that stops the currently playing fade when
           * a new fade starts, volume is changed or the sound is stopped.
           * @param  {Number} id The sound id.
           * @return {Howl}
           */
          _stopFade: function(id) {
            var self = this;
            var sound = self._soundById(id);
            if (sound && sound._interval) {
              if (self._webAudio) {
                sound._node.gain.cancelScheduledValues(Howler3.ctx.currentTime);
              }
              clearInterval(sound._interval);
              sound._interval = null;
              self.volume(sound._fadeTo, id);
              sound._fadeTo = null;
              self._emit("fade", id);
            }
            return self;
          },
          /**
           * Get/set the loop parameter on a sound. This method can optionally take 0, 1 or 2 arguments.
           *   loop() -> Returns the group's loop value.
           *   loop(id) -> Returns the sound id's loop value.
           *   loop(loop) -> Sets the loop value for all sounds in this Howl group.
           *   loop(loop, id) -> Sets the loop value of passed sound id.
           * @return {Howl/Boolean} Returns self or current loop value.
           */
          loop: function() {
            var self = this;
            var args = arguments;
            var loop, id, sound;
            if (args.length === 0) {
              return self._loop;
            } else if (args.length === 1) {
              if (typeof args[0] === "boolean") {
                loop = args[0];
                self._loop = loop;
              } else {
                sound = self._soundById(parseInt(args[0], 10));
                return sound ? sound._loop : false;
              }
            } else if (args.length === 2) {
              loop = args[0];
              id = parseInt(args[1], 10);
            }
            var ids = self._getSoundIds(id);
            for (var i = 0; i < ids.length; i++) {
              sound = self._soundById(ids[i]);
              if (sound) {
                sound._loop = loop;
                if (self._webAudio && sound._node && sound._node.bufferSource) {
                  sound._node.bufferSource.loop = loop;
                  if (loop) {
                    sound._node.bufferSource.loopStart = sound._start || 0;
                    sound._node.bufferSource.loopEnd = sound._stop;
                    if (self.playing(ids[i])) {
                      self.pause(ids[i], true);
                      self.play(ids[i], true);
                    }
                  }
                }
              }
            }
            return self;
          },
          /**
           * Get/set the playback rate of a sound. This method can optionally take 0, 1 or 2 arguments.
           *   rate() -> Returns the first sound node's current playback rate.
           *   rate(id) -> Returns the sound id's current playback rate.
           *   rate(rate) -> Sets the playback rate of all sounds in this Howl group.
           *   rate(rate, id) -> Sets the playback rate of passed sound id.
           * @return {Howl/Number} Returns self or the current playback rate.
           */
          rate: function() {
            var self = this;
            var args = arguments;
            var rate, id;
            if (args.length === 0) {
              id = self._sounds[0]._id;
            } else if (args.length === 1) {
              var ids = self._getSoundIds();
              var index = ids.indexOf(args[0]);
              if (index >= 0) {
                id = parseInt(args[0], 10);
              } else {
                rate = parseFloat(args[0]);
              }
            } else if (args.length === 2) {
              rate = parseFloat(args[0]);
              id = parseInt(args[1], 10);
            }
            var sound;
            if (typeof rate === "number") {
              if (self._state !== "loaded" || self._playLock) {
                self._queue.push({
                  event: "rate",
                  action: function() {
                    self.rate.apply(self, args);
                  }
                });
                return self;
              }
              if (typeof id === "undefined") {
                self._rate = rate;
              }
              id = self._getSoundIds(id);
              for (var i = 0; i < id.length; i++) {
                sound = self._soundById(id[i]);
                if (sound) {
                  if (self.playing(id[i])) {
                    sound._rateSeek = self.seek(id[i]);
                    sound._playStart = self._webAudio ? Howler3.ctx.currentTime : sound._playStart;
                  }
                  sound._rate = rate;
                  if (self._webAudio && sound._node && sound._node.bufferSource) {
                    sound._node.bufferSource.playbackRate.setValueAtTime(rate, Howler3.ctx.currentTime);
                  } else if (sound._node) {
                    sound._node.playbackRate = rate;
                  }
                  var seek = self.seek(id[i]);
                  var duration = (self._sprite[sound._sprite][0] + self._sprite[sound._sprite][1]) / 1e3 - seek;
                  var timeout = duration * 1e3 / Math.abs(sound._rate);
                  if (self._endTimers[id[i]] || !sound._paused) {
                    self._clearTimer(id[i]);
                    self._endTimers[id[i]] = setTimeout(self._ended.bind(self, sound), timeout);
                  }
                  self._emit("rate", sound._id);
                }
              }
            } else {
              sound = self._soundById(id);
              return sound ? sound._rate : self._rate;
            }
            return self;
          },
          /**
           * Get/set the seek position of a sound. This method can optionally take 0, 1 or 2 arguments.
           *   seek() -> Returns the first sound node's current seek position.
           *   seek(id) -> Returns the sound id's current seek position.
           *   seek(seek) -> Sets the seek position of the first sound node.
           *   seek(seek, id) -> Sets the seek position of passed sound id.
           * @return {Howl/Number} Returns self or the current seek position.
           */
          seek: function() {
            var self = this;
            var args = arguments;
            var seek, id;
            if (args.length === 0) {
              if (self._sounds.length) {
                id = self._sounds[0]._id;
              }
            } else if (args.length === 1) {
              var ids = self._getSoundIds();
              var index = ids.indexOf(args[0]);
              if (index >= 0) {
                id = parseInt(args[0], 10);
              } else if (self._sounds.length) {
                id = self._sounds[0]._id;
                seek = parseFloat(args[0]);
              }
            } else if (args.length === 2) {
              seek = parseFloat(args[0]);
              id = parseInt(args[1], 10);
            }
            if (typeof id === "undefined") {
              return 0;
            }
            if (typeof seek === "number" && (self._state !== "loaded" || self._playLock)) {
              self._queue.push({
                event: "seek",
                action: function() {
                  self.seek.apply(self, args);
                }
              });
              return self;
            }
            var sound = self._soundById(id);
            if (sound) {
              if (typeof seek === "number" && seek >= 0) {
                var playing = self.playing(id);
                if (playing) {
                  self.pause(id, true);
                }
                sound._seek = seek;
                sound._ended = false;
                self._clearTimer(id);
                if (!self._webAudio && sound._node && !isNaN(sound._node.duration)) {
                  sound._node.currentTime = seek;
                }
                var seekAndEmit = function() {
                  if (playing) {
                    self.play(id, true);
                  }
                  self._emit("seek", id);
                };
                if (playing && !self._webAudio) {
                  var emitSeek = function() {
                    if (!self._playLock) {
                      seekAndEmit();
                    } else {
                      setTimeout(emitSeek, 0);
                    }
                  };
                  setTimeout(emitSeek, 0);
                } else {
                  seekAndEmit();
                }
              } else {
                if (self._webAudio) {
                  var realTime = self.playing(id) ? Howler3.ctx.currentTime - sound._playStart : 0;
                  var rateSeek = sound._rateSeek ? sound._rateSeek - sound._seek : 0;
                  return sound._seek + (rateSeek + realTime * Math.abs(sound._rate));
                } else {
                  return sound._node.currentTime;
                }
              }
            }
            return self;
          },
          /**
           * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
           * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
           * @return {Boolean} True if playing and false if not.
           */
          playing: function(id) {
            var self = this;
            if (typeof id === "number") {
              var sound = self._soundById(id);
              return sound ? !sound._paused : false;
            }
            for (var i = 0; i < self._sounds.length; i++) {
              if (!self._sounds[i]._paused) {
                return true;
              }
            }
            return false;
          },
          /**
           * Get the duration of this sound. Passing a sound id will return the sprite duration.
           * @param  {Number} id The sound id to check. If none is passed, return full source duration.
           * @return {Number} Audio duration in seconds.
           */
          duration: function(id) {
            var self = this;
            var duration = self._duration;
            var sound = self._soundById(id);
            if (sound) {
              duration = self._sprite[sound._sprite][1] / 1e3;
            }
            return duration;
          },
          /**
           * Returns the current loaded state of this Howl.
           * @return {String} 'unloaded', 'loading', 'loaded'
           */
          state: function() {
            return this._state;
          },
          /**
           * Unload and destroy the current Howl object.
           * This will immediately stop all sound instances attached to this group.
           */
          unload: function() {
            var self = this;
            var sounds = self._sounds;
            for (var i = 0; i < sounds.length; i++) {
              if (!sounds[i]._paused) {
                self.stop(sounds[i]._id);
              }
              if (!self._webAudio) {
                self._clearSound(sounds[i]._node);
                sounds[i]._node.removeEventListener("error", sounds[i]._errorFn, false);
                sounds[i]._node.removeEventListener(Howler3._canPlayEvent, sounds[i]._loadFn, false);
                sounds[i]._node.removeEventListener("ended", sounds[i]._endFn, false);
                Howler3._releaseHtml5Audio(sounds[i]._node);
              }
              delete sounds[i]._node;
              self._clearTimer(sounds[i]._id);
            }
            var index = Howler3._howls.indexOf(self);
            if (index >= 0) {
              Howler3._howls.splice(index, 1);
            }
            var remCache = true;
            for (i = 0; i < Howler3._howls.length; i++) {
              if (Howler3._howls[i]._src === self._src || self._src.indexOf(Howler3._howls[i]._src) >= 0) {
                remCache = false;
                break;
              }
            }
            if (cache && remCache) {
              delete cache[self._src];
            }
            Howler3.noAudio = false;
            self._state = "unloaded";
            self._sounds = [];
            self = null;
            return null;
          },
          /**
           * Listen to a custom event.
           * @param  {String}   event Event name.
           * @param  {Function} fn    Listener to call.
           * @param  {Number}   id    (optional) Only listen to events for this sound.
           * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
           * @return {Howl}
           */
          on: function(event, fn, id, once) {
            var self = this;
            var events = self["_on" + event];
            if (typeof fn === "function") {
              events.push(once ? { id, fn, once } : { id, fn });
            }
            return self;
          },
          /**
           * Remove a custom event. Call without parameters to remove all events.
           * @param  {String}   event Event name.
           * @param  {Function} fn    Listener to remove. Leave empty to remove all.
           * @param  {Number}   id    (optional) Only remove events for this sound.
           * @return {Howl}
           */
          off: function(event, fn, id) {
            var self = this;
            var events = self["_on" + event];
            var i = 0;
            if (typeof fn === "number") {
              id = fn;
              fn = null;
            }
            if (fn || id) {
              for (i = 0; i < events.length; i++) {
                var isId = id === events[i].id;
                if (fn === events[i].fn && isId || !fn && isId) {
                  events.splice(i, 1);
                  break;
                }
              }
            } else if (event) {
              self["_on" + event] = [];
            } else {
              var keys = Object.keys(self);
              for (i = 0; i < keys.length; i++) {
                if (keys[i].indexOf("_on") === 0 && Array.isArray(self[keys[i]])) {
                  self[keys[i]] = [];
                }
              }
            }
            return self;
          },
          /**
           * Listen to a custom event and remove it once fired.
           * @param  {String}   event Event name.
           * @param  {Function} fn    Listener to call.
           * @param  {Number}   id    (optional) Only listen to events for this sound.
           * @return {Howl}
           */
          once: function(event, fn, id) {
            var self = this;
            self.on(event, fn, id, 1);
            return self;
          },
          /**
           * Emit all events of a specific type and pass the sound id.
           * @param  {String} event Event name.
           * @param  {Number} id    Sound ID.
           * @param  {Number} msg   Message to go with event.
           * @return {Howl}
           */
          _emit: function(event, id, msg) {
            var self = this;
            var events = self["_on" + event];
            for (var i = events.length - 1; i >= 0; i--) {
              if (!events[i].id || events[i].id === id || event === "load") {
                setTimeout(function(fn) {
                  fn.call(this, id, msg);
                }.bind(self, events[i].fn), 0);
                if (events[i].once) {
                  self.off(event, events[i].fn, events[i].id);
                }
              }
            }
            self._loadQueue(event);
            return self;
          },
          /**
           * Queue of actions initiated before the sound has loaded.
           * These will be called in sequence, with the next only firing
           * after the previous has finished executing (even if async like play).
           * @return {Howl}
           */
          _loadQueue: function(event) {
            var self = this;
            if (self._queue.length > 0) {
              var task = self._queue[0];
              if (task.event === event) {
                self._queue.shift();
                self._loadQueue();
              }
              if (!event) {
                task.action();
              }
            }
            return self;
          },
          /**
           * Fired when playback ends at the end of the duration.
           * @param  {Sound} sound The sound object to work with.
           * @return {Howl}
           */
          _ended: function(sound) {
            var self = this;
            var sprite = sound._sprite;
            if (!self._webAudio && sound._node && !sound._node.paused && !sound._node.ended && sound._node.currentTime < sound._stop) {
              setTimeout(self._ended.bind(self, sound), 100);
              return self;
            }
            var loop = !!(sound._loop || self._sprite[sprite][2]);
            self._emit("end", sound._id);
            if (!self._webAudio && loop) {
              self.stop(sound._id, true).play(sound._id);
            }
            if (self._webAudio && loop) {
              self._emit("play", sound._id);
              sound._seek = sound._start || 0;
              sound._rateSeek = 0;
              sound._playStart = Howler3.ctx.currentTime;
              var timeout = (sound._stop - sound._start) * 1e3 / Math.abs(sound._rate);
              self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
            }
            if (self._webAudio && !loop) {
              sound._paused = true;
              sound._ended = true;
              sound._seek = sound._start || 0;
              sound._rateSeek = 0;
              self._clearTimer(sound._id);
              self._cleanBuffer(sound._node);
              Howler3._autoSuspend();
            }
            if (!self._webAudio && !loop) {
              self.stop(sound._id, true);
            }
            return self;
          },
          /**
           * Clear the end timer for a sound playback.
           * @param  {Number} id The sound ID.
           * @return {Howl}
           */
          _clearTimer: function(id) {
            var self = this;
            if (self._endTimers[id]) {
              if (typeof self._endTimers[id] !== "function") {
                clearTimeout(self._endTimers[id]);
              } else {
                var sound = self._soundById(id);
                if (sound && sound._node) {
                  sound._node.removeEventListener("ended", self._endTimers[id], false);
                }
              }
              delete self._endTimers[id];
            }
            return self;
          },
          /**
           * Return the sound identified by this ID, or return null.
           * @param  {Number} id Sound ID
           * @return {Object}    Sound object or null.
           */
          _soundById: function(id) {
            var self = this;
            for (var i = 0; i < self._sounds.length; i++) {
              if (id === self._sounds[i]._id) {
                return self._sounds[i];
              }
            }
            return null;
          },
          /**
           * Return an inactive sound from the pool or create a new one.
           * @return {Sound} Sound playback object.
           */
          _inactiveSound: function() {
            var self = this;
            self._drain();
            for (var i = 0; i < self._sounds.length; i++) {
              if (self._sounds[i]._ended) {
                return self._sounds[i].reset();
              }
            }
            return new Sound2(self);
          },
          /**
           * Drain excess inactive sounds from the pool.
           */
          _drain: function() {
            var self = this;
            var limit = self._pool;
            var cnt = 0;
            var i = 0;
            if (self._sounds.length < limit) {
              return;
            }
            for (i = 0; i < self._sounds.length; i++) {
              if (self._sounds[i]._ended) {
                cnt++;
              }
            }
            for (i = self._sounds.length - 1; i >= 0; i--) {
              if (cnt <= limit) {
                return;
              }
              if (self._sounds[i]._ended) {
                if (self._webAudio && self._sounds[i]._node) {
                  self._sounds[i]._node.disconnect(0);
                }
                self._sounds.splice(i, 1);
                cnt--;
              }
            }
          },
          /**
           * Get all ID's from the sounds pool.
           * @param  {Number} id Only return one ID if one is passed.
           * @return {Array}    Array of IDs.
           */
          _getSoundIds: function(id) {
            var self = this;
            if (typeof id === "undefined") {
              var ids = [];
              for (var i = 0; i < self._sounds.length; i++) {
                ids.push(self._sounds[i]._id);
              }
              return ids;
            } else {
              return [id];
            }
          },
          /**
           * Load the sound back into the buffer source.
           * @param  {Sound} sound The sound object to work with.
           * @return {Howl}
           */
          _refreshBuffer: function(sound) {
            var self = this;
            sound._node.bufferSource = Howler3.ctx.createBufferSource();
            sound._node.bufferSource.buffer = cache[self._src];
            if (sound._panner) {
              sound._node.bufferSource.connect(sound._panner);
            } else {
              sound._node.bufferSource.connect(sound._node);
            }
            sound._node.bufferSource.loop = sound._loop;
            if (sound._loop) {
              sound._node.bufferSource.loopStart = sound._start || 0;
              sound._node.bufferSource.loopEnd = sound._stop || 0;
            }
            sound._node.bufferSource.playbackRate.setValueAtTime(sound._rate, Howler3.ctx.currentTime);
            return self;
          },
          /**
           * Prevent memory leaks by cleaning up the buffer source after playback.
           * @param  {Object} node Sound's audio node containing the buffer source.
           * @return {Howl}
           */
          _cleanBuffer: function(node) {
            var self = this;
            var isIOS = Howler3._navigator && Howler3._navigator.vendor.indexOf("Apple") >= 0;
            if (!node.bufferSource) {
              return self;
            }
            if (Howler3._scratchBuffer && node.bufferSource) {
              node.bufferSource.onended = null;
              node.bufferSource.disconnect(0);
              if (isIOS) {
                try {
                  node.bufferSource.buffer = Howler3._scratchBuffer;
                } catch (e) {
                }
              }
            }
            node.bufferSource = null;
            return self;
          },
          /**
           * Set the source to a 0-second silence to stop any downloading (except in IE).
           * @param  {Object} node Audio node to clear.
           */
          _clearSound: function(node) {
            var checkIE = /MSIE |Trident\//.test(Howler3._navigator && Howler3._navigator.userAgent);
            if (!checkIE) {
              node.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
            }
          }
        };
        var Sound2 = function(howl) {
          this._parent = howl;
          this.init();
        };
        Sound2.prototype = {
          /**
           * Initialize a new Sound object.
           * @return {Sound}
           */
          init: function() {
            var self = this;
            var parent = self._parent;
            self._muted = parent._muted;
            self._loop = parent._loop;
            self._volume = parent._volume;
            self._rate = parent._rate;
            self._seek = 0;
            self._paused = true;
            self._ended = true;
            self._sprite = "__default";
            self._id = ++Howler3._counter;
            parent._sounds.push(self);
            self.create();
            return self;
          },
          /**
           * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
           * @return {Sound}
           */
          create: function() {
            var self = this;
            var parent = self._parent;
            var volume = Howler3._muted || self._muted || self._parent._muted ? 0 : self._volume;
            if (parent._webAudio) {
              self._node = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
              self._node.gain.setValueAtTime(volume, Howler3.ctx.currentTime);
              self._node.paused = true;
              self._node.connect(Howler3.masterGain);
            } else if (!Howler3.noAudio) {
              self._node = Howler3._obtainHtml5Audio();
              self._errorFn = self._errorListener.bind(self);
              self._node.addEventListener("error", self._errorFn, false);
              self._loadFn = self._loadListener.bind(self);
              self._node.addEventListener(Howler3._canPlayEvent, self._loadFn, false);
              self._endFn = self._endListener.bind(self);
              self._node.addEventListener("ended", self._endFn, false);
              self._node.src = parent._src;
              self._node.preload = parent._preload === true ? "auto" : parent._preload;
              self._node.volume = volume * Howler3.volume();
              self._node.load();
            }
            return self;
          },
          /**
           * Reset the parameters of this sound to the original state (for recycle).
           * @return {Sound}
           */
          reset: function() {
            var self = this;
            var parent = self._parent;
            self._muted = parent._muted;
            self._loop = parent._loop;
            self._volume = parent._volume;
            self._rate = parent._rate;
            self._seek = 0;
            self._rateSeek = 0;
            self._paused = true;
            self._ended = true;
            self._sprite = "__default";
            self._id = ++Howler3._counter;
            return self;
          },
          /**
           * HTML5 Audio error listener callback.
           */
          _errorListener: function() {
            var self = this;
            self._parent._emit("loaderror", self._id, self._node.error ? self._node.error.code : 0);
            self._node.removeEventListener("error", self._errorFn, false);
          },
          /**
           * HTML5 Audio canplaythrough listener callback.
           */
          _loadListener: function() {
            var self = this;
            var parent = self._parent;
            parent._duration = Math.ceil(self._node.duration * 10) / 10;
            if (Object.keys(parent._sprite).length === 0) {
              parent._sprite = { __default: [0, parent._duration * 1e3] };
            }
            if (parent._state !== "loaded") {
              parent._state = "loaded";
              parent._emit("load");
              parent._loadQueue();
            }
            self._node.removeEventListener(Howler3._canPlayEvent, self._loadFn, false);
          },
          /**
           * HTML5 Audio ended listener callback.
           */
          _endListener: function() {
            var self = this;
            var parent = self._parent;
            if (parent._duration === Infinity) {
              parent._duration = Math.ceil(self._node.duration * 10) / 10;
              if (parent._sprite.__default[1] === Infinity) {
                parent._sprite.__default[1] = parent._duration * 1e3;
              }
              parent._ended(self);
            }
            self._node.removeEventListener("ended", self._endFn, false);
          }
        };
        var cache = {};
        var loadBuffer = function(self) {
          var url = self._src;
          if (cache[url]) {
            self._duration = cache[url].duration;
            loadSound(self);
            return;
          }
          if (/^data:[^;]+;base64,/.test(url)) {
            var data = atob(url.split(",")[1]);
            var dataView = new Uint8Array(data.length);
            for (var i = 0; i < data.length; ++i) {
              dataView[i] = data.charCodeAt(i);
            }
            decodeAudioData(dataView.buffer, self);
          } else {
            var xhr = new XMLHttpRequest();
            xhr.open(self._xhr.method, url, true);
            xhr.withCredentials = self._xhr.withCredentials;
            xhr.responseType = "arraybuffer";
            if (self._xhr.headers) {
              Object.keys(self._xhr.headers).forEach(function(key) {
                xhr.setRequestHeader(key, self._xhr.headers[key]);
              });
            }
            xhr.onload = function() {
              var code = (xhr.status + "")[0];
              if (code !== "0" && code !== "2" && code !== "3") {
                self._emit("loaderror", null, "Failed loading audio file with status: " + xhr.status + ".");
                return;
              }
              decodeAudioData(xhr.response, self);
            };
            xhr.onerror = function() {
              if (self._webAudio) {
                self._html5 = true;
                self._webAudio = false;
                self._sounds = [];
                delete cache[url];
                self.load();
              }
            };
            safeXhrSend(xhr);
          }
        };
        var safeXhrSend = function(xhr) {
          try {
            xhr.send();
          } catch (e) {
            xhr.onerror();
          }
        };
        var decodeAudioData = function(arraybuffer, self) {
          var error = function() {
            self._emit("loaderror", null, "Decoding audio data failed.");
          };
          var success = function(buffer) {
            if (buffer && self._sounds.length > 0) {
              cache[self._src] = buffer;
              loadSound(self, buffer);
            } else {
              error();
            }
          };
          if (typeof Promise !== "undefined" && Howler3.ctx.decodeAudioData.length === 1) {
            Howler3.ctx.decodeAudioData(arraybuffer).then(success).catch(error);
          } else {
            Howler3.ctx.decodeAudioData(arraybuffer, success, error);
          }
        };
        var loadSound = function(self, buffer) {
          if (buffer && !self._duration) {
            self._duration = buffer.duration;
          }
          if (Object.keys(self._sprite).length === 0) {
            self._sprite = { __default: [0, self._duration * 1e3] };
          }
          if (self._state !== "loaded") {
            self._state = "loaded";
            self._emit("load");
            self._loadQueue();
          }
        };
        var setupAudioContext = function() {
          if (!Howler3.usingWebAudio) {
            return;
          }
          try {
            if (typeof AudioContext !== "undefined") {
              Howler3.ctx = new AudioContext();
            } else if (typeof webkitAudioContext !== "undefined") {
              Howler3.ctx = new webkitAudioContext();
            } else {
              Howler3.usingWebAudio = false;
            }
          } catch (e) {
            Howler3.usingWebAudio = false;
          }
          if (!Howler3.ctx) {
            Howler3.usingWebAudio = false;
          }
          var iOS = /iP(hone|od|ad)/.test(Howler3._navigator && Howler3._navigator.platform);
          var appVersion = Howler3._navigator && Howler3._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
          var version = appVersion ? parseInt(appVersion[1], 10) : null;
          if (iOS && version && version < 9) {
            var safari = /safari/.test(Howler3._navigator && Howler3._navigator.userAgent.toLowerCase());
            if (Howler3._navigator && !safari) {
              Howler3.usingWebAudio = false;
            }
          }
          if (Howler3.usingWebAudio) {
            Howler3.masterGain = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
            Howler3.masterGain.gain.setValueAtTime(Howler3._muted ? 0 : Howler3._volume, Howler3.ctx.currentTime);
            Howler3.masterGain.connect(Howler3.ctx.destination);
          }
          Howler3._setup();
        };
        if (typeof define === "function" && define.amd) {
          define([], function() {
            return {
              Howler: Howler3,
              Howl: Howl3
            };
          });
        }
        if (typeof exports !== "undefined") {
          exports.Howler = Howler3;
          exports.Howl = Howl3;
        }
        if (typeof global !== "undefined") {
          global.HowlerGlobal = HowlerGlobal2;
          global.Howler = Howler3;
          global.Howl = Howl3;
          global.Sound = Sound2;
        } else if (typeof window !== "undefined") {
          window.HowlerGlobal = HowlerGlobal2;
          window.Howler = Howler3;
          window.Howl = Howl3;
          window.Sound = Sound2;
        }
      })();
      (function() {
        "use strict";
        HowlerGlobal.prototype._pos = [0, 0, 0];
        HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0];
        HowlerGlobal.prototype.stereo = function(pan) {
          var self = this;
          if (!self.ctx || !self.ctx.listener) {
            return self;
          }
          for (var i = self._howls.length - 1; i >= 0; i--) {
            self._howls[i].stereo(pan);
          }
          return self;
        };
        HowlerGlobal.prototype.pos = function(x, y, z) {
          var self = this;
          if (!self.ctx || !self.ctx.listener) {
            return self;
          }
          y = typeof y !== "number" ? self._pos[1] : y;
          z = typeof z !== "number" ? self._pos[2] : z;
          if (typeof x === "number") {
            self._pos = [x, y, z];
            if (typeof self.ctx.listener.positionX !== "undefined") {
              self.ctx.listener.positionX.setTargetAtTime(self._pos[0], Howler.ctx.currentTime, 0.1);
              self.ctx.listener.positionY.setTargetAtTime(self._pos[1], Howler.ctx.currentTime, 0.1);
              self.ctx.listener.positionZ.setTargetAtTime(self._pos[2], Howler.ctx.currentTime, 0.1);
            } else {
              self.ctx.listener.setPosition(self._pos[0], self._pos[1], self._pos[2]);
            }
          } else {
            return self._pos;
          }
          return self;
        };
        HowlerGlobal.prototype.orientation = function(x, y, z, xUp, yUp, zUp) {
          var self = this;
          if (!self.ctx || !self.ctx.listener) {
            return self;
          }
          var or = self._orientation;
          y = typeof y !== "number" ? or[1] : y;
          z = typeof z !== "number" ? or[2] : z;
          xUp = typeof xUp !== "number" ? or[3] : xUp;
          yUp = typeof yUp !== "number" ? or[4] : yUp;
          zUp = typeof zUp !== "number" ? or[5] : zUp;
          if (typeof x === "number") {
            self._orientation = [x, y, z, xUp, yUp, zUp];
            if (typeof self.ctx.listener.forwardX !== "undefined") {
              self.ctx.listener.forwardX.setTargetAtTime(x, Howler.ctx.currentTime, 0.1);
              self.ctx.listener.forwardY.setTargetAtTime(y, Howler.ctx.currentTime, 0.1);
              self.ctx.listener.forwardZ.setTargetAtTime(z, Howler.ctx.currentTime, 0.1);
              self.ctx.listener.upX.setTargetAtTime(xUp, Howler.ctx.currentTime, 0.1);
              self.ctx.listener.upY.setTargetAtTime(yUp, Howler.ctx.currentTime, 0.1);
              self.ctx.listener.upZ.setTargetAtTime(zUp, Howler.ctx.currentTime, 0.1);
            } else {
              self.ctx.listener.setOrientation(x, y, z, xUp, yUp, zUp);
            }
          } else {
            return or;
          }
          return self;
        };
        Howl.prototype.init = /* @__PURE__ */ (function(_super) {
          return function(o) {
            var self = this;
            self._orientation = o.orientation || [1, 0, 0];
            self._stereo = o.stereo || null;
            self._pos = o.pos || null;
            self._pannerAttr = {
              coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : 360,
              coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : 360,
              coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : 0,
              distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : "inverse",
              maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : 1e4,
              panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : "HRTF",
              refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : 1,
              rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : 1
            };
            self._onstereo = o.onstereo ? [{ fn: o.onstereo }] : [];
            self._onpos = o.onpos ? [{ fn: o.onpos }] : [];
            self._onorientation = o.onorientation ? [{ fn: o.onorientation }] : [];
            return _super.call(this, o);
          };
        })(Howl.prototype.init);
        Howl.prototype.stereo = function(pan, id) {
          var self = this;
          if (!self._webAudio) {
            return self;
          }
          if (self._state !== "loaded") {
            self._queue.push({
              event: "stereo",
              action: function() {
                self.stereo(pan, id);
              }
            });
            return self;
          }
          var pannerType = typeof Howler.ctx.createStereoPanner === "undefined" ? "spatial" : "stereo";
          if (typeof id === "undefined") {
            if (typeof pan === "number") {
              self._stereo = pan;
              self._pos = [pan, 0, 0];
            } else {
              return self._stereo;
            }
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              if (typeof pan === "number") {
                sound._stereo = pan;
                sound._pos = [pan, 0, 0];
                if (sound._node) {
                  sound._pannerAttr.panningModel = "equalpower";
                  if (!sound._panner || !sound._panner.pan) {
                    setupPanner(sound, pannerType);
                  }
                  if (pannerType === "spatial") {
                    if (typeof sound._panner.positionX !== "undefined") {
                      sound._panner.positionX.setValueAtTime(pan, Howler.ctx.currentTime);
                      sound._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime);
                      sound._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime);
                    } else {
                      sound._panner.setPosition(pan, 0, 0);
                    }
                  } else {
                    sound._panner.pan.setValueAtTime(pan, Howler.ctx.currentTime);
                  }
                }
                self._emit("stereo", sound._id);
              } else {
                return sound._stereo;
              }
            }
          }
          return self;
        };
        Howl.prototype.pos = function(x, y, z, id) {
          var self = this;
          if (!self._webAudio) {
            return self;
          }
          if (self._state !== "loaded") {
            self._queue.push({
              event: "pos",
              action: function() {
                self.pos(x, y, z, id);
              }
            });
            return self;
          }
          y = typeof y !== "number" ? 0 : y;
          z = typeof z !== "number" ? -0.5 : z;
          if (typeof id === "undefined") {
            if (typeof x === "number") {
              self._pos = [x, y, z];
            } else {
              return self._pos;
            }
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              if (typeof x === "number") {
                sound._pos = [x, y, z];
                if (sound._node) {
                  if (!sound._panner || sound._panner.pan) {
                    setupPanner(sound, "spatial");
                  }
                  if (typeof sound._panner.positionX !== "undefined") {
                    sound._panner.positionX.setValueAtTime(x, Howler.ctx.currentTime);
                    sound._panner.positionY.setValueAtTime(y, Howler.ctx.currentTime);
                    sound._panner.positionZ.setValueAtTime(z, Howler.ctx.currentTime);
                  } else {
                    sound._panner.setPosition(x, y, z);
                  }
                }
                self._emit("pos", sound._id);
              } else {
                return sound._pos;
              }
            }
          }
          return self;
        };
        Howl.prototype.orientation = function(x, y, z, id) {
          var self = this;
          if (!self._webAudio) {
            return self;
          }
          if (self._state !== "loaded") {
            self._queue.push({
              event: "orientation",
              action: function() {
                self.orientation(x, y, z, id);
              }
            });
            return self;
          }
          y = typeof y !== "number" ? self._orientation[1] : y;
          z = typeof z !== "number" ? self._orientation[2] : z;
          if (typeof id === "undefined") {
            if (typeof x === "number") {
              self._orientation = [x, y, z];
            } else {
              return self._orientation;
            }
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              if (typeof x === "number") {
                sound._orientation = [x, y, z];
                if (sound._node) {
                  if (!sound._panner) {
                    if (!sound._pos) {
                      sound._pos = self._pos || [0, 0, -0.5];
                    }
                    setupPanner(sound, "spatial");
                  }
                  if (typeof sound._panner.orientationX !== "undefined") {
                    sound._panner.orientationX.setValueAtTime(x, Howler.ctx.currentTime);
                    sound._panner.orientationY.setValueAtTime(y, Howler.ctx.currentTime);
                    sound._panner.orientationZ.setValueAtTime(z, Howler.ctx.currentTime);
                  } else {
                    sound._panner.setOrientation(x, y, z);
                  }
                }
                self._emit("orientation", sound._id);
              } else {
                return sound._orientation;
              }
            }
          }
          return self;
        };
        Howl.prototype.pannerAttr = function() {
          var self = this;
          var args = arguments;
          var o, id, sound;
          if (!self._webAudio) {
            return self;
          }
          if (args.length === 0) {
            return self._pannerAttr;
          } else if (args.length === 1) {
            if (typeof args[0] === "object") {
              o = args[0];
              if (typeof id === "undefined") {
                if (!o.pannerAttr) {
                  o.pannerAttr = {
                    coneInnerAngle: o.coneInnerAngle,
                    coneOuterAngle: o.coneOuterAngle,
                    coneOuterGain: o.coneOuterGain,
                    distanceModel: o.distanceModel,
                    maxDistance: o.maxDistance,
                    refDistance: o.refDistance,
                    rolloffFactor: o.rolloffFactor,
                    panningModel: o.panningModel
                  };
                }
                self._pannerAttr = {
                  coneInnerAngle: typeof o.pannerAttr.coneInnerAngle !== "undefined" ? o.pannerAttr.coneInnerAngle : self._coneInnerAngle,
                  coneOuterAngle: typeof o.pannerAttr.coneOuterAngle !== "undefined" ? o.pannerAttr.coneOuterAngle : self._coneOuterAngle,
                  coneOuterGain: typeof o.pannerAttr.coneOuterGain !== "undefined" ? o.pannerAttr.coneOuterGain : self._coneOuterGain,
                  distanceModel: typeof o.pannerAttr.distanceModel !== "undefined" ? o.pannerAttr.distanceModel : self._distanceModel,
                  maxDistance: typeof o.pannerAttr.maxDistance !== "undefined" ? o.pannerAttr.maxDistance : self._maxDistance,
                  refDistance: typeof o.pannerAttr.refDistance !== "undefined" ? o.pannerAttr.refDistance : self._refDistance,
                  rolloffFactor: typeof o.pannerAttr.rolloffFactor !== "undefined" ? o.pannerAttr.rolloffFactor : self._rolloffFactor,
                  panningModel: typeof o.pannerAttr.panningModel !== "undefined" ? o.pannerAttr.panningModel : self._panningModel
                };
              }
            } else {
              sound = self._soundById(parseInt(args[0], 10));
              return sound ? sound._pannerAttr : self._pannerAttr;
            }
          } else if (args.length === 2) {
            o = args[0];
            id = parseInt(args[1], 10);
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            sound = self._soundById(ids[i]);
            if (sound) {
              var pa = sound._pannerAttr;
              pa = {
                coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : pa.coneInnerAngle,
                coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : pa.coneOuterAngle,
                coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : pa.coneOuterGain,
                distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : pa.distanceModel,
                maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : pa.maxDistance,
                refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : pa.refDistance,
                rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : pa.rolloffFactor,
                panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : pa.panningModel
              };
              var panner = sound._panner;
              if (!panner) {
                if (!sound._pos) {
                  sound._pos = self._pos || [0, 0, -0.5];
                }
                setupPanner(sound, "spatial");
                panner = sound._panner;
              }
              panner.coneInnerAngle = pa.coneInnerAngle;
              panner.coneOuterAngle = pa.coneOuterAngle;
              panner.coneOuterGain = pa.coneOuterGain;
              panner.distanceModel = pa.distanceModel;
              panner.maxDistance = pa.maxDistance;
              panner.refDistance = pa.refDistance;
              panner.rolloffFactor = pa.rolloffFactor;
              panner.panningModel = pa.panningModel;
            }
          }
          return self;
        };
        Sound.prototype.init = /* @__PURE__ */ (function(_super) {
          return function() {
            var self = this;
            var parent = self._parent;
            self._orientation = parent._orientation;
            self._stereo = parent._stereo;
            self._pos = parent._pos;
            self._pannerAttr = parent._pannerAttr;
            _super.call(this);
            if (self._stereo) {
              parent.stereo(self._stereo);
            } else if (self._pos) {
              parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
            }
          };
        })(Sound.prototype.init);
        Sound.prototype.reset = /* @__PURE__ */ (function(_super) {
          return function() {
            var self = this;
            var parent = self._parent;
            self._orientation = parent._orientation;
            self._stereo = parent._stereo;
            self._pos = parent._pos;
            self._pannerAttr = parent._pannerAttr;
            if (self._stereo) {
              parent.stereo(self._stereo);
            } else if (self._pos) {
              parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
            } else if (self._panner) {
              self._panner.disconnect(0);
              self._panner = void 0;
              parent._refreshBuffer(self);
            }
            return _super.call(this);
          };
        })(Sound.prototype.reset);
        var setupPanner = function(sound, type) {
          type = type || "spatial";
          if (type === "spatial") {
            sound._panner = Howler.ctx.createPanner();
            sound._panner.coneInnerAngle = sound._pannerAttr.coneInnerAngle;
            sound._panner.coneOuterAngle = sound._pannerAttr.coneOuterAngle;
            sound._panner.coneOuterGain = sound._pannerAttr.coneOuterGain;
            sound._panner.distanceModel = sound._pannerAttr.distanceModel;
            sound._panner.maxDistance = sound._pannerAttr.maxDistance;
            sound._panner.refDistance = sound._pannerAttr.refDistance;
            sound._panner.rolloffFactor = sound._pannerAttr.rolloffFactor;
            sound._panner.panningModel = sound._pannerAttr.panningModel;
            if (typeof sound._panner.positionX !== "undefined") {
              sound._panner.positionX.setValueAtTime(sound._pos[0], Howler.ctx.currentTime);
              sound._panner.positionY.setValueAtTime(sound._pos[1], Howler.ctx.currentTime);
              sound._panner.positionZ.setValueAtTime(sound._pos[2], Howler.ctx.currentTime);
            } else {
              sound._panner.setPosition(sound._pos[0], sound._pos[1], sound._pos[2]);
            }
            if (typeof sound._panner.orientationX !== "undefined") {
              sound._panner.orientationX.setValueAtTime(sound._orientation[0], Howler.ctx.currentTime);
              sound._panner.orientationY.setValueAtTime(sound._orientation[1], Howler.ctx.currentTime);
              sound._panner.orientationZ.setValueAtTime(sound._orientation[2], Howler.ctx.currentTime);
            } else {
              sound._panner.setOrientation(sound._orientation[0], sound._orientation[1], sound._orientation[2]);
            }
          } else {
            sound._panner = Howler.ctx.createStereoPanner();
            sound._panner.pan.setValueAtTime(sound._stereo, Howler.ctx.currentTime);
          }
          sound._panner.connect(sound._node);
          if (!sound._paused) {
            sound._parent.pause(sound._id, true).play(sound._id, true);
          }
        };
      })();
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/audio.ts
  var import_howler = __toESM(require_howler());
  var AudioManager = class {
    bgm = null;
    sfx = {};
    muted = false;
    unlocked = false;
    unlockAndStartBgm() {
      if (this.unlocked) {
        if (this.bgm && !this.bgm.playing() && !this.muted) {
          this.bgm.play();
        }
        return;
      }
      this.unlocked = true;
      try {
        if (import_howler.Howler.ctx && import_howler.Howler.ctx.state === "suspended") {
          void import_howler.Howler.ctx.resume();
        }
      } catch {
      }
      this.bgm = new import_howler.Howl({
        src: ["assets/audio/lab_bgm.mp3"],
        loop: true,
        volume: 0.28,
        html5: false
      });
      const sfxFiles = {
        click: { path: "assets/audio/sfx_click.wav", vol: 0.5 },
        open: { path: "assets/audio/sfx_open.wav", vol: 0.55 },
        unlock: { path: "assets/audio/sfx_unlock.wav", vol: 0.65 },
        error: { path: "assets/audio/sfx_error.wav", vol: 0.55 },
        fluctuation: { path: "assets/audio/sfx_fluctuation.wav", vol: 0.45 },
        victory: { path: "assets/audio/sfx_victory.wav", vol: 0.7 },
        step: { path: "assets/audio/sfx_step.wav", vol: 0.22 }
      };
      Object.keys(sfxFiles).forEach((name) => {
        const cfg = sfxFiles[name];
        this.sfx[name] = new import_howler.Howl({
          src: [cfg.path],
          volume: cfg.vol
        });
      });
      if (!this.muted) {
        this.bgm.play();
      }
    }
    play(name) {
      if (this.muted || !this.unlocked) return;
      this.sfx[name]?.play();
    }
    /**
     * Upbeat layered Web Audio chime/fanfare when students get a station right!
     */
    playCorrectFanfare(isFinal = false) {
      if (this.muted || !this.unlocked) return;
      try {
        const ctx = import_howler.Howler.ctx;
        if (!ctx) return;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const now = ctx.currentTime + 0.02;
        const notes = isFinal ? [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51, 1567.98] : [523.25, 659.25, 783.99, 1046.5, 1318.51];
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.22, now);
        master.connect(ctx.destination);
        notes.forEach((freq, i) => {
          const start = now + i * 0.075;
          const dur = i === notes.length - 1 ? 0.52 : 0.22;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(1e-3, start);
          gain.gain.linearRampToValueAtTime(0.65, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(1e-3, start + dur);
          osc.connect(gain);
          gain.connect(master);
          osc.start(start);
          osc.stop(start + dur + 0.02);
          if (i >= 2) {
            const shimmer = ctx.createOscillator();
            const sGain = ctx.createGain();
            shimmer.type = "sine";
            shimmer.frequency.setValueAtTime(freq * 2, start);
            sGain.gain.setValueAtTime(1e-3, start);
            sGain.gain.linearRampToValueAtTime(0.22, start + 0.02);
            sGain.gain.exponentialRampToValueAtTime(1e-3, start + dur * 0.9);
            shimmer.connect(sGain);
            sGain.connect(master);
            shimmer.start(start);
            shimmer.stop(start + dur + 0.02);
          }
        });
        const chordStart = now + (notes.length - 1) * 0.075;
        const chordFreqs = [523.25, 659.25, 783.99, 1046.5];
        chordFreqs.forEach((freq) => {
          const pad = ctx.createOscillator();
          const pGain = ctx.createGain();
          pad.type = "sine";
          pad.frequency.setValueAtTime(freq, chordStart);
          pGain.gain.setValueAtTime(1e-3, chordStart);
          pGain.gain.linearRampToValueAtTime(0.18, chordStart + 0.04);
          pGain.gain.exponentialRampToValueAtTime(1e-3, chordStart + 0.65);
          pad.connect(pGain);
          pGain.connect(master);
          pad.start(chordStart);
          pad.stop(chordStart + 0.68);
        });
      } catch {
      }
    }
    /**
     * Quick sparkling two-note chime when unlocking an access code gate.
     */
    playMiniChime() {
      if (this.muted || !this.unlocked) return;
      try {
        const ctx = import_howler.Howler.ctx;
        if (!ctx) return;
        if (ctx.state === "suspended") void ctx.resume();
        const now = ctx.currentTime + 0.01;
        [659.25, 987.77].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(1e-3, now + idx * 0.07);
          gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.07 + 0.012);
          gain.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.07 + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.24);
        });
      } catch {
      }
    }
    /**
     * Synthesized sci-fi emergency klaxon/alarm when a power fluctuation or blackout begins.
     */
    playEmergencyAlarm() {
      if (this.muted || !this.unlocked) return;
      try {
        const ctx = import_howler.Howler.ctx;
        if (!ctx) return;
        if (ctx.state === "suspended") void ctx.resume();
        const now = ctx.currentTime + 0.02;
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.16, now);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1600, now);
        filter.connect(master);
        master.connect(ctx.destination);
        for (let i = 0; i < 3; i++) {
          const start = now + i * 0.42;
          const dur = 0.34;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(860, start);
          osc.frequency.linearRampToValueAtTime(620, start + dur);
          gain.gain.setValueAtTime(1e-3, start);
          gain.gain.linearRampToValueAtTime(0.55, start + 0.03);
          gain.gain.setValueAtTime(0.5, start + dur - 0.06);
          gain.gain.exponentialRampToValueAtTime(1e-3, start + dur);
          osc.connect(gain);
          gain.connect(filter);
          osc.start(start);
          osc.stop(start + dur + 0.02);
        }
      } catch {
      }
    }
    /**
     * Synthesized computer/AI voice prompt via Web Speech API when a station is solved.
     * Gracefully no-ops if muted or if speechSynthesis is unavailable.
     */
    speakComputerPrompt(text) {
      if (this.muted || !this.unlocked) return;
      try {
        if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
          return;
        }
        const synth = window.speechSynthesis;
        synth.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "en-US";
        utter.rate = 1.08;
        utter.pitch = 1.16;
        utter.volume = 0.85;
        const voices = synth.getVoices?.() ?? [];
        if (voices.length > 0) {
          const preferred = voices.find((v) => /en[-_]US/i.test(v.lang) && /google|aria|zira|samantha|alex|daniel/i.test(v.name)) || voices.find((v) => /en[-_]US/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
          if (preferred) {
            utter.voice = preferred;
          }
        }
        synth.speak(utter);
      } catch {
      }
    }
    toggleMute() {
      this.muted = !this.muted;
      import_howler.Howler.mute(this.muted);
      if (this.muted) {
        try {
          window.speechSynthesis?.cancel();
        } catch {
        }
      }
      return this.muted;
    }
    isMuted() {
      return this.muted;
    }
  };

  // src/scenes/LabScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/platform.ts
  var memoryStore = /* @__PURE__ */ new Map();
  var platform = {
    async loadBestTime() {
      try {
        const storage = window.pillowfort?.storage;
        if (storage?.getItem) {
          const val = await Promise.race([
            Promise.resolve(storage.getItem("fpg_best_time")),
            new Promise((resolve) => setTimeout(() => resolve(null), 400))
          ]);
          return val ? Number(val) : null;
        }
        const local = window.localStorage.getItem("fpg_best_time");
        return local ? Number(local) : null;
      } catch {
        const mem = memoryStore.get("fpg_best_time");
        return mem ? Number(mem) : null;
      }
    },
    async saveBestTime(remainingSec) {
      const val = String(Math.floor(remainingSec));
      memoryStore.set("fpg_best_time", val);
      try {
        const storage = window.pillowfort?.storage;
        if (storage?.setItem) {
          await Promise.resolve(storage.setItem("fpg_best_time", val));
          return;
        }
        window.localStorage.setItem("fpg_best_time", val);
      } catch {
      }
    },
    hideTouchGamepad() {
      try {
        window.pillowfort?.gamepad?.hide?.();
      } catch {
      }
    }
  };

  // src/puzzles.ts
  var STATIONS = [
    {
      id: 1,
      codeChar: "K",
      requiredCode: null,
      worldX: 480,
      shortName: "KE vs. PE",
      fullTitle: "Station 1 \u2014 Kinetic & Potential Energy",
      solTag: "STATION 01 \u2022 VA SOL PS.5A",
      subtitle: "Identify whether each lab system primarily stores Potential Energy (PE) or exhibits Kinetic Energy (KE)."
    },
    {
      id: 2,
      codeChar: "8",
      requiredCode: "K",
      worldX: 1040,
      shortName: "KE Calculation",
      fullTitle: "Station 2 \u2014 Kinetic Energy Calculation",
      solTag: "STATION 02 \u2022 VA SOL PS.5A",
      subtitle: "Use the kinetic energy formula KE = \xBD \xD7 m \xD7 v\xB2 to compute exact energy output in Joules (J) and analyze speed effects."
    },
    {
      id: 3,
      codeChar: "T",
      requiredCode: "8",
      worldX: 1600,
      shortName: "Transformations",
      fullTitle: "Station 3 \u2014 Energy Transformations",
      solTag: "STATION 03 \u2022 VA SOL PS.5B",
      subtitle: "Match each lab device to the correct energy transformation pathway."
    },
    {
      id: 4,
      codeChar: "C",
      requiredCode: "T",
      worldX: 2160,
      shortName: "Conservation",
      fullTitle: "Station 4 \u2014 Law of Conservation of Energy",
      solTag: "STATION 04 \u2022 VA SOL PS.5B",
      subtitle: "Apply conservation of energy in mechanical systems where Total Energy = PE + KE."
    },
    {
      id: 5,
      codeChar: "9",
      requiredCode: "C",
      worldX: 2720,
      shortName: "Energy Transfer",
      fullTitle: "Station 5 \u2014 Facility Power Transfer Chain",
      solTag: "STATION 05 \u2022 VA SOL PS.5C",
      subtitle: "Trace the facility power transfer chain and identify how thermal and radiant energy transfer through matter and space!"
    },
    {
      id: 6,
      codeChar: "X",
      requiredCode: "9",
      worldX: 3280,
      shortName: "Thermal Mini-Quiz",
      fullTitle: "Station 6 \u2014 Transformations & Thermal Transfer Mini-Quiz",
      solTag: "STATION 06 \u2022 VA SOL PS.5B\u2013C",
      subtitle: "Master conduction, convection, radiation, and energy transformations in this final mini-quiz to ignite the Master Power Core!"
    }
  ];
  var VOCAB_TERMS = [
    {
      term: "Kinetic Energy (KE)",
      tag: "PS.5A",
      definition: "The energy of motion. Any moving object has kinetic energy, which depends on its mass and velocity (KE = \xBD \xD7 m \xD7 v\xB2).",
      example: "A rolling lab cart, spinning wind turbine, or flowing river."
    },
    {
      term: "Potential Energy (PE)",
      tag: "PS.5A",
      definition: "Stored energy based on an object\u2019s position (height above the ground) or condition (stretched or compressed shape).",
      example: "A coaster car paused at the top of a hill or a compressed steel spring."
    },
    {
      term: "Law of Conservation of Energy",
      tag: "PS.5B",
      definition: "Energy cannot be created or destroyed; it can only transform from one form to another or transfer between objects. Total energy stays constant.",
      example: "On a frictionless track, as PE decreases going downhill, KE increases by the exact same amount."
    },
    {
      term: "Energy Transformation",
      tag: "PS.5B",
      definition: "The process of energy changing from one form into one or more different forms.",
      example: "A solar panel transforms radiant (light) energy into electrical energy."
    },
    {
      term: "Energy Transfer",
      tag: "PS.5C",
      definition: "The movement of energy from one object, place, or system to another\u2014such as thermal energy moving via conduction, convection, or radiation.",
      example: "Heat moving from a hot boiler pipe directly into a metal turbine casing by conduction."
    },
    {
      term: "Mechanical Energy",
      tag: "PS.5A\u2013B",
      definition: "The combined total of kinetic energy and potential energy in a moving or positioned system (Mechanical Energy = KE + PE).",
      example: "A swinging pendulum or a spinning steam turbine."
    },
    {
      term: "Thermal Energy",
      tag: "PS.5B\u2013C",
      definition: "The total kinetic energy of the constantly moving atoms and molecules inside a substance; often felt as heat.",
      example: "Warmth produced by an electric toaster coil or friction on a track."
    },
    {
      term: "Chemical Energy",
      tag: "PS.5B",
      definition: "Potential energy stored inside the chemical bonds of matter, released when a chemical reaction occurs.",
      example: "Energy stored inside batteries, fuel for a generator, or food."
    },
    {
      term: "Joule (J)",
      tag: "PS.5A",
      definition: "The standard SI metric unit used to measure all forms of energy and work.",
      example: "A 4 kg cart moving at 3 m/s has 18 Joules (18 J) of kinetic energy."
    }
  ];
  var STATION_1_SCENARIOS = [
    {
      id: "coaster",
      label: "Roller Coaster at Peak",
      desc: "A test car is paused at the highest peak of the gravity track, 12 meters above the ground.",
      answer: "PE"
    },
    {
      id: "cart",
      label: "Rolling Lab Cart",
      desc: "A 4 kg sensor cart is gliding rapidly along the frictionless air track at 5 m/s.",
      answer: "KE"
    },
    {
      id: "spring",
      label: "Compressed Coil Spring",
      desc: "A heavy steel spring is tightly compressed and held stationary inside a launch clamp.",
      answer: "PE"
    },
    {
      id: "band",
      label: "Stretched Launch Band",
      desc: "A thick elastic band is pulled back tightly across a launcher and held still before release.",
      answer: "PE"
    },
    {
      id: "turbine",
      label: "Spinning Wind Fan",
      desc: "A laboratory turbine blade is spinning rapidly at 120 rotations per minute inside the wind tunnel.",
      answer: "KE"
    }
  ];
  var STATION_2_PROBLEMS = [
    {
      id: "calc1",
      prompt: "A lab cart has a mass (m) of 4 kg and moves at a velocity (v) of 3 m/s. What is its Kinetic Energy?",
      given: "m = 4 kg  |  v = 3 m/s",
      options: ["12 J", "18 J", "24 J", "36 J"],
      answer: "18 J",
      explanation: "Calc 1: KE = \xBD \xD7 4 kg \xD7 (3 m/s)\xB2 = 2 \xD7 9 = 18 J."
    },
    {
      id: "calc2",
      prompt: "A 2 kg flywheel test puck glides at a velocity (v) of 5 m/s. What is its Kinetic Energy?",
      given: "m = 2 kg  |  v = 5 m/s",
      options: ["10 J", "20 J", "25 J", "50 J"],
      answer: "25 J",
      explanation: "Calc 2: KE = \xBD \xD7 2 kg \xD7 (5 m/s)\xB2 = 1 \xD7 25 = 25 J."
    },
    {
      id: "calc3",
      prompt: "A 6 kg diagnostic rover rolls down the lab corridor at a velocity (v) of 2 m/s. What is its Kinetic Energy?",
      given: "m = 6 kg  |  v = 2 m/s",
      options: ["6 J", "12 J", "24 J", "36 J"],
      answer: "12 J",
      explanation: "Calc 3: KE = \xBD \xD7 6 kg \xD7 (2 m/s)\xB2 = 3 \xD7 4 = 12 J."
    },
    {
      id: "calc4",
      prompt: "A 4 kg sensor drone doubles its speed from 2 m/s to 4 m/s. What happens to its Kinetic Energy?",
      given: "m = 4 kg  |  v: 2 m/s \u2192 4 m/s (2\xD7 speed)",
      options: ["Stays the same", "Doubles (2\xD7)", "Triples (3\xD7)", "Quadruples (4\xD7)"],
      answer: "Quadruples (4\xD7)",
      explanation: "Calc 4: Because velocity is squared (v\xB2), doubling speed multiplies KE by 2\xB2 = 4\xD7 (from 8 J to 32 J)!"
    }
  ];
  var STATION_3_DEVICES = [
    {
      id: "solar",
      device: "Photovoltaic Solar Panel",
      options: ["Radiant \u2192 Electrical", "Thermal \u2192 Mechanical", "Chemical \u2192 Nuclear"],
      answer: "Radiant \u2192 Electrical"
    },
    {
      id: "toaster",
      device: "Electric Heating Coil (Toaster)",
      options: ["Mechanical \u2192 Sound", "Electrical \u2192 Thermal", "Radiant \u2192 Chemical"],
      answer: "Electrical \u2192 Thermal"
    },
    {
      id: "flashlight",
      device: "Battery-Powered Flashlight",
      options: ["Chemical \u2192 Electrical \u2192 Radiant", "Electrical \u2192 Mechanical \u2192 Sound", "Thermal \u2192 Chemical \u2192 Radiant"],
      answer: "Chemical \u2192 Electrical \u2192 Radiant"
    },
    {
      id: "fan",
      device: "Electric Ventilation Fan",
      options: ["Electrical \u2192 Mechanical", "Chemical \u2192 Radiant", "Thermal \u2192 Nuclear"],
      answer: "Electrical \u2192 Mechanical"
    },
    {
      id: "generator",
      device: "Fuel-Powered Backup Generator",
      options: ["Radiant \u2192 Mechanical \u2192 Thermal", "Chemical \u2192 Mechanical \u2192 Electrical", "Electrical \u2192 Chemical \u2192 Sound"],
      answer: "Chemical \u2192 Mechanical \u2192 Electrical"
    }
  ];
  var STATION_4_DATA = {
    principleQuestion: "In a closed system with no friction, what happens to total mechanical energy as a pendulum swings downward?",
    principleOptions: [
      "Total energy decreases as height drops.",
      "Energy is neither created nor destroyed; PE converts to KE while total energy stays constant.",
      "New kinetic energy is created out of nothing at the bottom."
    ],
    principleAnswer: "Energy is neither created nor destroyed; PE converts to KE while total energy stays constant.",
    calcQuestion: "A closed-system test cart has Total Mechanical Energy = 100 J. At mid-slope, its Potential Energy (PE) is 35 J. What is its Kinetic Energy (KE)?",
    calcOptions: ["35 J", "50 J", "65 J", "135 J"],
    calcAnswer: "65 J",
    calc2Question: "Higher up on the same 100 J frictionless track, the cart\u2019s Kinetic Energy (KE) is 20 J. What is its Potential Energy (PE) there?",
    calc2Options: ["20 J", "60 J", "80 J", "120 J"],
    calc2Answer: "80 J",
    frictionQuestion: "When friction slows down a real rolling cart on a lab track, why is energy STILL conserved?",
    frictionOptions: [
      "The kinetic energy disappears completely from the universe.",
      "Mechanical energy transforms into thermal (heat) and sound energy, so total energy stays the same.",
      "Friction destroys potential energy to cool down the track."
    ],
    frictionAnswer: "Mechanical energy transforms into thermal (heat) and sound energy, so total energy stays the same."
  };
  var STATION_5_NODES = [
    { id: "turbine", title: "1. Steam Turbine", role: "Pressurized steam spins blades (Mechanical)" },
    { id: "generator", title: "2. Generator", role: "Spinning magnets induce current (Electrical)" },
    { id: "transformer", title: "3. Transformer", role: "Adjusts voltage for safe transmission" },
    { id: "grid", title: "4. Facility Grid", role: "Delivers electrical energy to lab terminals" }
  ];
  var STATION_5_DISPLAY_ORDER = ["transformer", "turbine", "grid", "generator"];
  var STATION_5_CORRECT_ORDER = ["turbine", "generator", "transformer", "grid"];
  var STATION_5_TRANSFER_QUESTIONS = [
    {
      id: "conduction",
      prompt: "How does thermal energy transfer from hot steam pipes directly into the touching metal turbine housing?",
      options: ["Conduction (direct contact)", "Radiation (light waves)", "Nuclear fission"],
      answer: "Conduction (direct contact)",
      explanation: "Conduction transfers thermal energy through direct particle-to-particle contact between touching objects."
    },
    {
      id: "radiation",
      prompt: "Sunlight travels across empty space to charge the lab\u2019s rooftop solar arrays. Which type of energy transfer moves energy without needing matter?",
      options: ["Conduction", "Convection", "Radiation"],
      answer: "Radiation",
      explanation: "Radiation transfers energy as electromagnetic waves and can travel through the vacuum of empty space."
    }
  ];
  var STATION_6_MINI_QUIZ = [
    {
      id: "q_conduction",
      prompt: "A researcher touches a warm copper heat sink and thermal energy moves directly from the metal into their glove. Which thermal transfer is this?",
      options: ["Conduction", "Convection", "Radiation"],
      answer: "Conduction",
      explanation: "Q1: Conduction transfers thermal energy through direct particle-to-particle contact."
    },
    {
      id: "q_convection",
      prompt: "Warm air rises from a lab heating vent while cooler air sinks to replace it, creating a circulating loop. Which thermal transfer is this?",
      options: ["Conduction", "Convection", "Radiation"],
      answer: "Convection",
      explanation: "Q2: Convection transfers thermal energy through the circular movement of warm and cool fluids (liquids or gases)."
    },
    {
      id: "q_radiation",
      prompt: "An infrared heat lamp warms a sample beaker across the lab bench without touching it or blowing air. Which thermal transfer is this?",
      options: ["Conduction", "Convection", "Radiation"],
      answer: "Radiation",
      explanation: "Q3: Radiation transfers thermal energy via electromagnetic waves without needing direct contact or a fluid."
    },
    {
      id: "q_transform",
      prompt: "Falling water spins a hydroelectric turbine connected to a generator, slightly warming the metal bearings. Which energy transformation occurs?",
      options: [
        "Thermal \u2192 Chemical \u2192 Nuclear",
        "Potential \u2192 Kinetic \u2192 Electrical (+ Thermal)",
        "Sound \u2192 Radiant \u2192 Chemical"
      ],
      answer: "Potential \u2192 Kinetic \u2192 Electrical (+ Thermal)",
      explanation: "Q4: Elevated water (Potential) falls and spins blades (Kinetic) to generate Electricity, with friction producing a little Thermal energy."
    }
  ];
  var CELEBRATION_CALLOUTS = [
    "\u26A1 POWER SURGE! NAILED IT!",
    "\u{1F680} EUREKA! CIRCUIT ENERGIZED!",
    "\u2728 BRILLIANT SCIENCE! GRID BOOSTED!",
    "\u{1F50B} VOLTAGE MAXED! AWESOME WORK!",
    "\u{1F31F} LAB GENIUSES! CODE UNLOCKED!",
    "\u{1F3C6} MASTER SCIENTISTS! CORE IGNITED!"
  ];
  function getAccessCodeDistractors(requiredCode) {
    const pool = ["K", "8", "T", "C", "9", "X", "4", "E", "P"];
    const result = [requiredCode];
    for (const ch of pool) {
      if (result.length >= 4) break;
      if (!result.includes(ch)) result.push(ch);
    }
    return result.sort((a, b) => a.charCodeAt(0) * 7 % 13 - b.charCodeAt(0) * 7 % 13);
  }

  // src/scenes/LabScene.ts
  var WORLD_WIDTH = 3960;
  var CORE_X = 3720;
  var BASE_HEIGHT = 720;
  var FLOOR_Y = 602;
  var MOVE_SPEED = 310;
  var INTERACT_RADIUS = 145;
  var TOTAL_TIME_SEC = 30 * 60;
  var PLAYER_BASE_SCALE = 0.68;
  var FLUCTUATION_FIRST_INTERVAL = 32;
  var FLUCTUATION_MIN_INTERVAL = 35;
  var FLUCTUATION_MAX_INTERVAL = 45;
  var FLUCTUATION_WARNING_SEC = 4;
  var FLUCTUATION_DURATION_SEC = 2.8;
  var LabScene = class extends import_phaser.default.Scene {
    audio;
    ui;
    // World display objects
    bgTile;
    floorTile;
    circuitGraphics;
    terminalFxGraphics;
    fxGraphics;
    fluctuationOverlay;
    powerCore;
    coreGlow;
    coreLabel;
    coreSubLabel;
    // Directional beacon & off-screen arrow
    beaconContainer;
    beaconText;
    beaconBeam;
    edgePointerContainer;
    edgePointerBg;
    edgePointerText;
    // Players
    p1;
    p2;
    p1Tag;
    p2Tag;
    p1Facing = "right";
    p2Facing = "right";
    p1TargetX = null;
    p1AutoOpenStation = null;
    p1WalkPhase = 0;
    p2WalkPhase = 0;
    p1Moving = false;
    p2Moving = false;
    celebrateTimer = 0;
    stepCooldown = 0;
    dustCooldown = 0;
    // Stations & particles
    stationVisuals = [];
    particles = [];
    ambientSpawnTimer = 0;
    // Input keys
    keys;
    prevGamepadInteract = [false, false];
    isCoarsePointer = false;
    // Game state
    screen = "title";
    timeRemainingSec = TOTAL_TIME_SEC;
    solvedStations = [];
    activeStationId = null;
    totalAttempts = 0;
    correctAttempts = 0;
    paused = false;
    // Power fluctuation state
    fluctuationTimer = FLUCTUATION_FIRST_INTERVAL;
    fluctuationWarning = false;
    fluctuationWarningSec = 0;
    fluctuationActive = false;
    fluctuationRemaining = 0;
    animClock = 0;
    boundResizeHandler = null;
    constructor() {
      super({ key: "LabScene" });
    }
    bindServices(audio, ui) {
      this.audio = audio;
      this.ui = ui;
    }
    preload() {
      this.load.image("lab_bg", "assets/backgrounds/lab_bg.png");
      this.load.image("lab_floor", "assets/backgrounds/lab_floor_deck.png");
      this.load.image("p1_idle", "assets/sprites/p1_researcher.png");
      this.load.image("p2_idle", "assets/sprites/p2_researcher.png");
      this.load.image("power_core", "assets/sprites/power_core.png");
      this.load.spritesheet("station_terminal", "assets/sprites/station_terminal_2x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("p1_walk", "assets/sprites/p1_walk_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("p2_walk", "assets/sprites/p2_walk_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.stationVisuals = [];
      this.particles = [];
      this.p1TargetX = null;
      this.p1AutoOpenStation = null;
      this.p1Facing = "right";
      this.p2Facing = "right";
      this.p1Moving = false;
      this.p2Moving = false;
      this.celebrateTimer = 0;
      this.paused = false;
      this.isCoarsePointer = !!window.matchMedia?.("(pointer: coarse)").matches;
      this.createAnimations();
      this.buildWorld();
      this.buildPlayers();
      this.buildDirectionalGuides();
      this.setupInputs();
      this.setupCameraAndLayout();
      this.registerGameHandle();
      for (let i = 0; i < 38; i++) {
        this.spawnAmbientMote(import_phaser.default.Math.Between(60, WORLD_WIDTH - 80), import_phaser.default.Math.Between(140, FLOOR_Y - 20));
      }
      this.ui.syncState(this.getStateSnapshot());
      platform.hideTouchGamepad();
      this.events.once("shutdown", () => {
        if (this.boundResizeHandler) {
          this.scale.off("resize", this.boundResizeHandler);
          this.boundResizeHandler = null;
        }
      });
    }
    createAnimations() {
      if (!this.anims.exists("p1_walk_anim")) {
        this.anims.create({
          key: "p1_walk_anim",
          frames: this.anims.generateFrameNumbers("p1_walk", { start: 0, end: 23 }),
          frameRate: 13,
          repeat: -1
        });
      }
      if (!this.anims.exists("p2_walk_anim")) {
        this.anims.create({
          key: "p2_walk_anim",
          frames: this.anims.generateFrameNumbers("p2_walk", { start: 0, end: 23 }),
          frameRate: 13,
          repeat: -1
        });
      }
    }
    buildWorld() {
      this.bgTile = this.add.tileSprite(0, 0, WORLD_WIDTH, 550, "lab_bg").setOrigin(0, 0).setTileScale(0.54, 0.54).setDepth(0);
      this.floorTile = this.add.tileSprite(0, 520, WORLD_WIDTH, 240, "lab_floor").setOrigin(0, 0).setTileScale(0.48, 0.48).setDepth(1);
      this.circuitGraphics = this.add.graphics().setDepth(3);
      this.beaconBeam = this.add.rectangle(STATIONS[0].worldX, FLOOR_Y - 190, 118, 380, 2282478, 0.08).setDepth(3.5);
      this.terminalFxGraphics = this.add.graphics().setDepth(6);
      STATIONS.forEach((st) => {
        const glow = this.add.circle(st.worldX, FLOOR_Y - 88, 108, 2282478, 0.12).setDepth(4);
        const sprite = this.add.sprite(st.worldX, FLOOR_Y + 4, "station_terminal", 0).setOrigin(0.5, 1).setScale(0.76).setDepth(5).setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", () => {
          if (this.screen !== "playing" || this.activeStationId !== null) return;
          const dist = Math.abs(this.p1.x - st.worldX);
          if (dist <= INTERACT_RADIUS) {
            this.openStation(st.id);
          } else {
            this.p1TargetX = st.worldX;
            this.p1AutoOpenStation = st.id;
          }
        });
        const labelBg = this.add.rectangle(st.worldX, FLOOR_Y - 284, 306, 46, 397858, 0.94).setStrokeStyle(2.5, 2282478, 0.8).setDepth(7);
        const labelText = this.add.text(st.worldX, FLOOR_Y - 284, `ST-0${st.id}: ${st.shortName}`, {
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: "22px",
          fontStyle: "bold",
          color: "#f0f9ff",
          shadow: { offsetX: 0, offsetY: 2, color: "#000000", blur: 4, fill: true }
        }).setOrigin(0.5).setDepth(8);
        const promptBg = this.add.rectangle(st.worldX, FLOOR_Y - 230, 324, 38, 334382, 0.96).setStrokeStyle(2, 3462041, 0.95).setDepth(14).setVisible(false);
        const promptText = this.add.text(st.worldX, FLOOR_Y - 230, "\u25B6 [E] / [ENTER] OPEN TERMINAL", {
          fontFamily: '"Space Mono", monospace',
          fontSize: "17px",
          fontStyle: "bold",
          color: "#ecfdf5",
          shadow: { offsetX: 0, offsetY: 2, color: "#000000", blur: 4, fill: true }
        }).setOrigin(0.5).setDepth(15).setVisible(false);
        this.stationVisuals.push({
          id: st.id,
          x: st.worldX,
          sprite,
          labelBg,
          labelText,
          promptBg,
          promptText,
          glowCircle: glow
        });
      });
      this.coreGlow = this.add.circle(CORE_X, FLOOR_Y - 140, 165, 2282478, 0.14).setDepth(4);
      this.powerCore = this.add.image(CORE_X, FLOOR_Y + 8, "power_core").setOrigin(0.5, 1).setScale(0.76).setDepth(5);
      this.coreLabel = this.add.text(CORE_X, FLOOR_Y - 322, "MASTER POWER CORE", {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "24px",
        fontStyle: "bold",
        color: "#67e8f9",
        backgroundColor: "rgba(6, 18, 34, 0.94)",
        padding: { x: 14, y: 6 }
      }).setOrigin(0.5).setDepth(8);
      this.coreSubLabel = this.add.text(CORE_X, FLOOR_Y - 284, `0 / ${STATIONS.length} STATIONS ONLINE`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: "16px",
        fontStyle: "bold",
        color: "#fde68a",
        backgroundColor: "rgba(6, 18, 34, 0.9)",
        padding: { x: 10, y: 4 }
      }).setOrigin(0.5).setDepth(8);
      this.fxGraphics = this.add.graphics().setDepth(16);
      this.fluctuationOverlay = this.add.graphics().setDepth(20);
    }
    buildPlayers() {
      this.p1 = this.add.sprite(240, FLOOR_Y + 6, "p1_idle").setOrigin(0.5, 1).setScale(PLAYER_BASE_SCALE).setDepth(10);
      this.p2 = this.add.sprite(330, FLOOR_Y + 6, "p2_idle").setOrigin(0.5, 1).setScale(PLAYER_BASE_SCALE).setDepth(11);
      this.p1Tag = this.add.text(this.p1.x, this.p1.y - 196, "P1 NOVA", {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "19px",
        fontStyle: "bold",
        color: "#38bdf8",
        backgroundColor: "rgba(6, 18, 34, 0.92)",
        padding: { x: 10, y: 4 },
        shadow: { offsetX: 0, offsetY: 2, color: "#000000", blur: 4, fill: true }
      }).setOrigin(0.5).setDepth(15);
      this.p2Tag = this.add.text(this.p2.x, this.p2.y - 196, "P2 VOLT", {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "19px",
        fontStyle: "bold",
        color: "#fbbf24",
        backgroundColor: "rgba(6, 18, 34, 0.92)",
        padding: { x: 10, y: 4 },
        shadow: { offsetX: 0, offsetY: 2, color: "#000000", blur: 4, fill: true }
      }).setOrigin(0.5).setDepth(15);
    }
    buildDirectionalGuides() {
      const bg = this.add.rectangle(0, 0, 210, 38, 339499, 0.95).setStrokeStyle(2.5, 3462041, 1);
      const arrow = this.add.triangle(0, 26, -12, -8, 12, -8, 0, 10, 3462041, 1);
      this.beaconText = this.add.text(0, 0, "\u25BC NEXT STATION", {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "18px",
        fontStyle: "bold",
        color: "#a7f3d0"
      }).setOrigin(0.5);
      this.beaconContainer = this.add.container(STATIONS[0].worldX, FLOOR_Y - 344, [bg, arrow, this.beaconText]).setDepth(17).setVisible(false);
      this.edgePointerBg = this.add.rectangle(0, 0, 220, 46, 401464, 0.95).setStrokeStyle(2.5, 2282478, 1);
      this.edgePointerText = this.add.text(0, 0, "NEXT: ST-01 \u2192", {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "20px",
        fontStyle: "bold",
        color: "#e0f7ff"
      }).setOrigin(0.5);
      this.edgePointerContainer = this.add.container(200, 360, [this.edgePointerBg, this.edgePointerText]).setDepth(19).setVisible(false);
      this.edgePointerContainer.setScrollFactor(0, 0, true);
    }
    setupInputs() {
      const kb = this.input.keyboard;
      this.keys = {
        w: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
        a: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
        s: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
        d: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
        e: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E),
        space: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
        left: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT),
        up: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
        down: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
        enter: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ENTER),
        shift: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SHIFT)
      };
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        if (this.screen !== "playing" || this.activeStationId !== null) return;
        if (currentlyOver.length > 0) return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        this.p1TargetX = import_phaser.default.Math.Clamp(worldPt.x, 90, WORLD_WIDTH - 120);
        this.p1AutoOpenStation = null;
      });
    }
    setupCameraAndLayout() {
      this.cameras.main.setBounds(0, 0, WORLD_WIDTH, BASE_HEIGHT);
      const applyLayout = () => {
        const h = this.scale.height;
        const zoomY = h / BASE_HEIGHT;
        const baseZoom = import_phaser.default.Math.Clamp(zoomY, 0.55, 1.35);
        this.cameras.main.setZoom(baseZoom);
      };
      applyLayout();
      this.boundResizeHandler = applyLayout;
      this.scale.on("resize", applyLayout);
    }
    startMission() {
      this.audio.unlockAndStartBgm();
      this.screen = "playing";
      this.timeRemainingSec = TOTAL_TIME_SEC;
      this.solvedStations = [];
      this.activeStationId = null;
      this.totalAttempts = 0;
      this.correctAttempts = 0;
      this.fluctuationTimer = FLUCTUATION_FIRST_INTERVAL;
      this.fluctuationWarning = false;
      this.fluctuationWarningSec = 0;
      this.fluctuationActive = false;
      this.fluctuationRemaining = 0;
      this.celebrateTimer = 0;
      this.p1.setPosition(240, FLOOR_Y + 6);
      this.p2.setPosition(330, FLOOR_Y + 6);
      this.p1TargetX = null;
      this.p1AutoOpenStation = null;
      this.ui.resetSelections();
      this.refreshStationVisuals();
      this.ui.syncState(this.getStateSnapshot());
    }
    onStationSolved(stationId) {
      this.totalAttempts += 1;
      this.correctAttempts += 1;
      if (!this.solvedStations.includes(stationId)) {
        this.solvedStations.push(stationId);
      }
      const isFinal = this.solvedStations.length >= STATIONS.length;
      this.audio.play("unlock");
      this.audio.playCorrectFanfare(isFinal);
      this.refreshStationVisuals();
      const st = STATIONS.find((s) => s.id === stationId);
      if (st) {
        const voiceLine = isFinal ? `Station ${st.id} online. Access code ${st.codeChar} unlocked. All systems operational. Facility power restored!` : `Station ${st.id} online. ${st.shortName} verified. Access code ${st.codeChar} unlocked.`;
        this.time.delayedCall(350, () => {
          this.audio.speakComputerPrompt(voiceLine);
        });
      }
      if (st) {
        this.spawnCelebrationBurst(st.worldX, FLOOR_Y - 110, st.id, st.codeChar);
        const sv = this.stationVisuals.find((v) => v.id === stationId);
        if (sv) {
          this.tweens.add({
            targets: sv.glowCircle,
            scale: 1.55,
            alpha: 0.72,
            duration: 320,
            yoyo: true,
            repeat: 1,
            ease: "Sine.easeOut",
            onComplete: () => {
              sv.glowCircle.setScale(1);
              sv.glowCircle.setAlpha(0.24);
            }
          });
        }
      }
      this.spawnPlayerConfetti(this.p1.x, this.p1.y - 110);
      this.spawnPlayerConfetti(this.p2.x, this.p2.y - 110);
      this.celebrateTimer = 2.4;
      this.cameras.main.flash(320, 52, 211, 153, false);
      if (isFinal) {
        this.spawnCelebrationBurst(3160, FLOOR_Y - 140, 5, "\u26A1");
        this.time.delayedCall(1500, () => {
          if (this.screen === "playing") {
            this.screen = "victory";
            this.activeStationId = null;
            this.audio.play("victory");
            void platform.saveBestTime(this.timeRemainingSec);
            this.ui.syncState(this.getStateSnapshot());
          }
        });
      } else {
        this.ui.syncState(this.getStateSnapshot());
      }
    }
    spawnPlayerConfetti(x, y) {
      const palette = [3462041, 2282478, 16638023, 16478597, 10980346, 3718648];
      for (let i = 0; i < 16; i++) {
        const angle = import_phaser.default.Math.FloatBetween(-Math.PI * 0.9, -Math.PI * 0.1);
        const speed = import_phaser.default.Math.Between(110, 260);
        this.particles.push({
          x: x + import_phaser.default.Math.FloatBetween(-18, 18),
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          life: import_phaser.default.Math.FloatBetween(0.95, 1.65),
          maxLife: 1.65,
          radius: import_phaser.default.Math.FloatBetween(5, 8.5),
          color: palette[i % palette.length],
          kind: "confetti",
          rot: import_phaser.default.Math.FloatBetween(0, Math.PI * 2),
          vrot: import_phaser.default.Math.FloatBetween(-9, 9)
        });
      }
    }
    spawnCelebrationBurst(x, y, stationId, codeChar) {
      this.particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        life: 0.85,
        maxLife: 0.85,
        radius: 18,
        color: 3462041,
        kind: "ring"
      });
      this.particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        life: 0.65,
        maxLife: 0.65,
        radius: 8,
        color: 2282478,
        kind: "ring"
      });
      const palette = [3462041, 2282478, 16638023, 6809849, 11006928, 16478597, 12616956];
      for (let i = 0; i < 44; i++) {
        const angle = Math.PI * 2 * i / 44 + (Math.random() - 0.5) * 0.2;
        const speed = import_phaser.default.Math.Between(100, 320);
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 75,
          life: import_phaser.default.Math.FloatBetween(0.7, 1.45),
          maxLife: 1.45,
          radius: import_phaser.default.Math.FloatBetween(3.5, 7.5),
          color: palette[i % palette.length],
          kind: "spark"
        });
      }
      for (let i = 0; i < 28; i++) {
        const angle = import_phaser.default.Math.FloatBetween(-Math.PI * 0.95, -Math.PI * 0.05);
        const speed = import_phaser.default.Math.Between(120, 310);
        this.particles.push({
          x: x + import_phaser.default.Math.FloatBetween(-26, 26),
          y: y - 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 50,
          life: import_phaser.default.Math.FloatBetween(1.1, 1.85),
          maxLife: 1.85,
          radius: import_phaser.default.Math.FloatBetween(5.5, 9),
          color: palette[i * 2 % palette.length],
          kind: "confetti",
          rot: import_phaser.default.Math.FloatBetween(0, Math.PI * 2),
          vrot: import_phaser.default.Math.FloatBetween(-10, 10)
        });
      }
      const hype = CELEBRATION_CALLOUTS[(stationId - 1) % CELEBRATION_CALLOUTS.length];
      const label = codeChar === "\u26A1" ? "\u26A1 MASTER POWER CORE ONLINE!" : `${hype}  CODE: [ ${codeChar} ]`;
      const popupStartY = Math.min(y - 220, FLOOR_Y - 340);
      const popup = this.add.text(x, popupStartY, label, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "28px",
        fontStyle: "bold",
        color: "#fef08a",
        backgroundColor: "rgba(5, 36, 34, 0.96)",
        padding: { x: 18, y: 9 },
        shadow: { offsetX: 0, offsetY: 2, color: "#000000", blur: 6, fill: true }
      }).setOrigin(0.5).setScale(0.65).setDepth(18);
      this.tweens.add({
        targets: popup,
        scale: 1.06,
        duration: 240,
        ease: "Back.easeOut"
      });
      this.tweens.add({
        targets: popup,
        y: popupStartY - 95,
        alpha: 0,
        delay: 450,
        duration: 2100,
        ease: "Cubic.easeOut",
        onComplete: () => popup.destroy()
      });
    }
    spawnAmbientMote(x, y) {
      const energizedRatio = this.solvedStations.length / STATIONS.length;
      const color = Math.random() < energizedRatio ? 3462041 : 2282478;
      this.particles.push({
        x,
        y,
        vx: import_phaser.default.Math.FloatBetween(-12, 12),
        vy: import_phaser.default.Math.FloatBetween(-28, -12),
        life: import_phaser.default.Math.FloatBetween(2.5, 5.2),
        maxLife: 5.2,
        radius: import_phaser.default.Math.FloatBetween(2, 4),
        color,
        kind: "mote"
      });
    }
    spawnFootstepDust(x, y, color) {
      for (let i = 0; i < 3; i++) {
        this.particles.push({
          x: x + import_phaser.default.Math.FloatBetween(-8, 8),
          y: y - 4,
          vx: import_phaser.default.Math.FloatBetween(-32, 32),
          vy: import_phaser.default.Math.FloatBetween(-38, -12),
          life: 0.35,
          maxLife: 0.35,
          radius: import_phaser.default.Math.FloatBetween(2.5, 4.5),
          color,
          kind: "dust"
        });
      }
    }
    onWrongAttempt() {
      this.totalAttempts += 1;
      this.timeRemainingSec = Math.max(0, this.timeRemainingSec - 10);
      this.audio.play("error");
      this.cameras.main.shake(180, 4e-3);
      this.ui.syncState(this.getStateSnapshot());
    }
    onTerminalClosed() {
      this.activeStationId = null;
      this.ui.syncState(this.getStateSnapshot());
    }
    openStation(stationId) {
      if (this.screen !== "playing") return;
      this.activeStationId = stationId;
      this.p1TargetX = null;
      this.p1AutoOpenStation = null;
      this.audio.play("open");
      const st = STATIONS.find((s) => s.id === stationId);
      if (st) {
        const targetPlayer = Math.abs(this.p1.x - st.worldX) <= Math.abs(this.p2.x - st.worldX) ? this.p1 : this.p2;
        this.tweens.add({
          targets: targetPlayer,
          scaleY: PLAYER_BASE_SCALE * 1.09,
          scaleX: PLAYER_BASE_SCALE * 0.94,
          duration: 110,
          yoyo: true,
          ease: "Sine.easeOut"
        });
      }
      const coopBoost = !!st && Math.abs(this.p1.x - st.worldX) <= INTERACT_RADIUS + 40 && Math.abs(this.p2.x - st.worldX) <= INTERACT_RADIUS + 40;
      this.ui.openTerminal(stationId, this.solvedStations, coopBoost);
      this.ui.syncState(this.getStateSnapshot());
    }
    refreshStationVisuals() {
      const nextId = this.solvedStations.length + 1;
      this.stationVisuals.forEach((sv) => {
        const solved = this.solvedStations.includes(sv.id);
        const isNext = sv.id === nextId;
        sv.sprite.setFrame(solved || isNext ? 1 : 0);
        sv.glowCircle.setFillStyle(
          solved ? 3462041 : isNext ? 2282478 : 16096779,
          solved ? 0.24 : isNext ? 0.18 : 0.06
        );
        sv.labelBg.setStrokeStyle(2.5, solved ? 3462041 : isNext ? 2282478 : 6583435, 0.95);
        sv.labelText.setColor(solved ? "#a7f3d0" : isNext ? "#ffffff" : "#94a3b8");
      });
      const solvedCount = this.solvedStations.length;
      if (solvedCount >= STATIONS.length) {
        this.coreSubLabel.setText("\u26A1 ALL 5 STATIONS ONLINE!");
        this.coreSubLabel.setColor("#6ee7b7");
      } else {
        this.coreSubLabel.setText(`${solvedCount} / 5 STATIONS ONLINE`);
        this.coreSubLabel.setColor("#fde68a");
      }
    }
    update(_time, delta) {
      if (this.paused) return;
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.animClock += dt;
      if (this.screen === "playing") {
        this.timeRemainingSec = Math.max(0, this.timeRemainingSec - dt);
        if (this.timeRemainingSec <= 0) {
          this.screen = "gameover";
          this.activeStationId = null;
          this.audio.play("error");
          this.ui.syncState(this.getStateSnapshot());
          return;
        }
        this.ui.tickLockout(dt);
        this.updatePowerFluctuations(dt);
        if (this.activeStationId === null && !this.ui.isVocabOpen()) {
          this.updatePlayers(dt);
        } else {
          this.p1Moving = false;
          this.p2Moving = false;
          this.setPlayerIdle(this.p1, "p1_idle");
          this.setPlayerIdle(this.p2, "p2_idle");
        }
        this.animateCharacters(dt);
        this.ui.syncState(this.getStateSnapshot());
      } else if (this.screen === "title") {
        const camX = 120 + Math.sin(this.animClock * 0.22) * 120;
        this.cameras.main.scrollX = camX;
        this.animateCharacters(dt);
      }
      this.updateCamera(dt);
      this.updateParticles(dt);
      this.drawCircuitWires();
      this.drawTerminalScreens();
      this.drawParticlesAndCoreFx();
      this.drawFluctuationLighting();
      this.updateStationPrompts();
      this.updateDirectionalGuides();
    }
    updatePowerFluctuations(dt) {
      if (this.activeStationId !== null && !this.fluctuationActive) {
        return;
      }
      if (this.fluctuationActive) {
        this.fluctuationRemaining -= dt;
        if (this.fluctuationRemaining <= 0) {
          this.fluctuationActive = false;
          this.fluctuationWarning = false;
          this.fluctuationWarningSec = 0;
          this.fluctuationTimer = import_phaser.default.Math.Between(FLUCTUATION_MIN_INTERVAL, FLUCTUATION_MAX_INTERVAL);
        }
      } else if (this.fluctuationWarning) {
        this.fluctuationWarningSec -= dt;
        if (this.fluctuationWarningSec <= 0) {
          this.fluctuationWarning = false;
          this.fluctuationWarningSec = 0;
          this.triggerFluctuation();
        }
      } else {
        this.fluctuationTimer -= dt;
        if (this.fluctuationTimer <= 0) {
          this.fluctuationWarning = true;
          this.fluctuationWarningSec = FLUCTUATION_WARNING_SEC;
        }
      }
    }
    triggerFluctuation() {
      this.fluctuationWarning = false;
      this.fluctuationWarningSec = 0;
      this.fluctuationActive = true;
      this.fluctuationRemaining = FLUCTUATION_DURATION_SEC;
      this.audio.play("fluctuation");
      this.audio.playEmergencyAlarm();
    }
    updatePlayers(dt) {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const gp0 = pads[0];
      const gp1 = pads[1];
      let vx1 = 0;
      if (this.keys.a.isDown) vx1 -= 1;
      if (this.keys.d.isDown) vx1 += 1;
      if (gp0 && Math.abs(gp0.axes[0] ?? 0) > 0.25) vx1 = Math.sign(gp0.axes[0]);
      if (vx1 !== 0) {
        this.p1TargetX = null;
        this.p1AutoOpenStation = null;
      } else if (this.p1TargetX !== null) {
        const diff = this.p1TargetX - this.p1.x;
        if (Math.abs(diff) > 10) {
          vx1 = Math.sign(diff);
        } else {
          this.p1TargetX = null;
          if (this.p1AutoOpenStation !== null) {
            const openId = this.p1AutoOpenStation;
            this.p1AutoOpenStation = null;
            this.openStation(openId);
          }
        }
      }
      let vx2 = 0;
      if (this.keys.left.isDown) vx2 -= 1;
      if (this.keys.right.isDown) vx2 += 1;
      if (gp1 && Math.abs(gp1.axes[0] ?? 0) > 0.25) vx2 = Math.sign(gp1.axes[0]);
      this.p1Moving = vx1 !== 0;
      this.p2Moving = vx2 !== 0;
      if (vx1 !== 0) {
        this.p1.x = import_phaser.default.Math.Clamp(this.p1.x + vx1 * MOVE_SPEED * dt, 70, WORLD_WIDTH - 120);
        this.p1Facing = vx1 > 0 ? "right" : "left";
        this.p1.setFlipX(this.p1Facing === "left");
        this.p1WalkPhase += dt * 13;
        if (this.p1.anims.currentAnim?.key !== "p1_walk_anim") {
          this.p1.play("p1_walk_anim");
        }
      } else {
        this.setPlayerIdle(this.p1, "p1_idle");
      }
      if (vx2 !== 0) {
        this.p2.x = import_phaser.default.Math.Clamp(this.p2.x + vx2 * MOVE_SPEED * dt, 70, WORLD_WIDTH - 120);
        this.p2Facing = vx2 > 0 ? "right" : "left";
        this.p2.setFlipX(this.p2Facing === "left");
        this.p2WalkPhase += dt * 13;
        if (this.p2.anims.currentAnim?.key !== "p2_walk_anim") {
          this.p2.play("p2_walk_anim");
        }
      } else {
        this.setPlayerIdle(this.p2, "p2_idle");
      }
      if (vx1 !== 0 || vx2 !== 0) {
        this.stepCooldown -= dt;
        if (this.stepCooldown <= 0) {
          this.audio.play("step");
          this.stepCooldown = 0.28;
        }
        this.dustCooldown -= dt;
        if (this.dustCooldown <= 0) {
          if (vx1 !== 0) this.spawnFootstepDust(this.p1.x, FLOOR_Y + 4, 3718648);
          if (vx2 !== 0) this.spawnFootstepDust(this.p2.x, FLOOR_Y + 4, 16498468);
          this.dustCooldown = 0.18;
        }
      }
      const gp0Interact = !!(gp0 && gp0.buttons[0]?.pressed);
      const p1Pressed = import_phaser.default.Input.Keyboard.JustDown(this.keys.e) || import_phaser.default.Input.Keyboard.JustDown(this.keys.space) || gp0Interact && !this.prevGamepadInteract[0];
      this.prevGamepadInteract[0] = gp0Interact;
      if (p1Pressed) {
        const near = this.findNearestStation(this.p1.x);
        if (near !== null) this.openStation(near);
      }
      const gp1Interact = !!(gp1 && gp1.buttons[0]?.pressed);
      const p2Pressed = import_phaser.default.Input.Keyboard.JustDown(this.keys.enter) || import_phaser.default.Input.Keyboard.JustDown(this.keys.shift) || gp1Interact && !this.prevGamepadInteract[1];
      this.prevGamepadInteract[1] = gp1Interact;
      if (p2Pressed) {
        const near = this.findNearestStation(this.p2.x);
        if (near !== null) this.openStation(near);
      }
    }
    animateCharacters(dt) {
      const baseY = FLOOR_Y + 6;
      let celebHop1 = 0;
      let celebHop2 = 0;
      let celebRot1 = 0;
      let celebRot2 = 0;
      if (this.celebrateTimer > 0) {
        this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
        const t = this.animClock * 11;
        celebHop1 = Math.abs(Math.sin(t)) * 26;
        celebHop2 = Math.abs(Math.sin(t + 0.9)) * 26;
        celebRot1 = Math.sin(t) * 0.08;
        celebRot2 = Math.sin(t + 0.9) * 0.08;
        if (Math.random() < dt * 14) {
          this.particles.push({
            x: this.p1.x + import_phaser.default.Math.FloatBetween(-24, 24),
            y: this.p1.y - import_phaser.default.Math.FloatBetween(60, 150),
            vx: import_phaser.default.Math.FloatBetween(-25, 25),
            vy: import_phaser.default.Math.FloatBetween(-80, -35),
            life: 0.55,
            maxLife: 0.55,
            radius: 4,
            color: 16638023,
            kind: "spark"
          });
          this.particles.push({
            x: this.p2.x + import_phaser.default.Math.FloatBetween(-24, 24),
            y: this.p2.y - import_phaser.default.Math.FloatBetween(60, 150),
            vx: import_phaser.default.Math.FloatBetween(-25, 25),
            vy: import_phaser.default.Math.FloatBetween(-80, -35),
            life: 0.55,
            maxLife: 0.55,
            radius: 4,
            color: 3462041,
            kind: "spark"
          });
        }
      }
      if (this.p1Moving) {
        const bob = Math.abs(Math.sin(this.p1WalkPhase)) * 7;
        const squash = Math.sin(this.p1WalkPhase * 2) * 0.03;
        this.p1.y = baseY - bob - celebHop1;
        this.p1.setScale(PLAYER_BASE_SCALE * (1 - squash), PLAYER_BASE_SCALE * (1 + squash));
        this.p1.setRotation((this.p1Facing === "right" ? 0.035 : -0.035) + celebRot1);
      } else {
        const breathe = Math.sin(this.animClock * 3) * 0.024;
        this.p1.y = baseY - celebHop1;
        this.p1.setScale(PLAYER_BASE_SCALE * (1 - breathe * 0.55), PLAYER_BASE_SCALE * (1 + breathe));
        this.p1.setRotation(celebRot1);
      }
      if (this.p2Moving) {
        const bob = Math.abs(Math.sin(this.p2WalkPhase)) * 7;
        const squash = Math.sin(this.p2WalkPhase * 2) * 0.03;
        this.p2.y = baseY - bob - celebHop2;
        this.p2.setScale(PLAYER_BASE_SCALE * (1 - squash), PLAYER_BASE_SCALE * (1 + squash));
        this.p2.setRotation((this.p2Facing === "right" ? 0.035 : -0.035) + celebRot2);
      } else {
        const breathe = Math.sin(this.animClock * 3 + 1.4) * 0.024;
        this.p2.y = baseY - celebHop2;
        this.p2.setScale(PLAYER_BASE_SCALE * (1 - breathe * 0.55), PLAYER_BASE_SCALE * (1 + breathe));
        this.p2.setRotation(celebRot2);
      }
      this.p1Tag.setPosition(this.p1.x, this.p1.y - 196);
      this.p2Tag.setPosition(this.p2.x, this.p2.y - 196);
    }
    setPlayerIdle(sprite, idleKey) {
      if (sprite.anims.isPlaying) {
        sprite.stop();
      }
      if (sprite.texture.key !== idleKey) {
        sprite.setTexture(idleKey);
      }
    }
    findNearestStation(x) {
      let bestId = null;
      let bestDist = INTERACT_RADIUS;
      for (const st of STATIONS) {
        const d = Math.abs(x - st.worldX);
        if (d <= bestDist) {
          bestDist = d;
          bestId = st.id;
        }
      }
      return bestId;
    }
    updateCamera(dt) {
      if (this.screen === "title") return;
      const midX = (this.p1.x + this.p2.x) * 0.5;
      const cam = this.cameras.main;
      const viewW = cam.width / cam.zoom;
      const targetScrollX = import_phaser.default.Math.Clamp(midX - viewW * 0.5, 0, Math.max(0, WORLD_WIDTH - viewW));
      cam.scrollX = import_phaser.default.Math.Linear(cam.scrollX, targetScrollX, Math.min(1, dt * 6));
    }
    updateParticles(dt) {
      this.ambientSpawnTimer -= dt;
      if (this.ambientSpawnTimer <= 0 && this.particles.length < 95) {
        const cam = this.cameras.main;
        const viewW = cam.width / cam.zoom;
        const spawnX = import_phaser.default.Math.Clamp(
          cam.scrollX + import_phaser.default.Math.FloatBetween(-80, viewW + 80),
          60,
          WORLD_WIDTH - 80
        );
        this.spawnAmbientMote(spawnX, FLOOR_Y - import_phaser.default.Math.FloatBetween(10, 120));
        this.ambientSpawnTimer = 0.18;
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        if (p.kind === "ring") {
          p.radius += dt * 230;
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.kind === "spark") {
            p.vy += 260 * dt;
          }
        }
      }
    }
    drawCircuitWires() {
      const g = this.circuitGraphics;
      g.clear();
      const wireY = FLOOR_Y - 12;
      const nodes = [...STATIONS.map((s) => s.worldX), CORE_X];
      const nextId = this.solvedStations.length + 1;
      for (let i = 0; i < nodes.length - 1; i++) {
        const x1 = nodes[i];
        const x2 = nodes[i + 1];
        const stationId = i + 1;
        const energized = this.solvedStations.includes(stationId);
        const leadingToNext = stationId + 1 === nextId;
        g.lineStyle(12, 529960, 0.94);
        g.beginPath();
        g.moveTo(x1, wireY);
        g.lineTo(x2, wireY);
        g.strokePath();
        const color = energized ? 3462041 : leadingToNext ? 2282478 : 3359061;
        const alpha = energized ? 0.95 : leadingToNext ? 0.55 : 0.4;
        g.lineStyle(4, color, alpha);
        g.beginPath();
        g.moveTo(x1, wireY);
        g.lineTo(x2, wireY);
        g.strokePath();
        if (energized) {
          for (let k = 0; k < 3; k++) {
            const pulseT = (this.animClock * 0.72 + i * 0.19 + k * 0.333) % 1;
            const px = import_phaser.default.Math.Linear(x1, x2, pulseT);
            const tailX = import_phaser.default.Math.Linear(x1, x2, Math.max(0, pulseT - 0.06));
            g.lineStyle(5, 6809849, 0.55);
            g.beginPath();
            g.moveTo(tailX, wireY);
            g.lineTo(px, wireY);
            g.strokePath();
            g.fillStyle(16777215, 0.95);
            g.fillCircle(px, wireY, 5.5);
            g.fillStyle(3462041, 0.4);
            g.fillCircle(px, wireY, 14);
          }
          const arcT = (this.animClock * 1.9 + i * 0.41) % 1;
          const ax = import_phaser.default.Math.Linear(x1 + 30, x2 - 30, arcT);
          const jitter = Math.sin(this.animClock * 42 + i) * 6;
          g.lineStyle(2, 11006928, 0.75);
          g.beginPath();
          g.moveTo(ax - 12, wireY);
          g.lineTo(ax, wireY + jitter);
          g.lineTo(ax + 12, wireY);
          g.strokePath();
        } else if (leadingToNext) {
          for (let c = 0; c < 4; c++) {
            const ct = (this.animClock * 0.5 + c * 0.25) % 1;
            const cx = import_phaser.default.Math.Linear(x1 + 30, x2 - 30, ct);
            const ca = Math.sin(ct * Math.PI) * 0.85;
            g.lineStyle(3, 2282478, ca);
            g.beginPath();
            g.moveTo(cx - 7, wireY - 7);
            g.lineTo(cx + 3, wireY);
            g.lineTo(cx - 7, wireY + 7);
            g.strokePath();
          }
        }
      }
      const allOnline = this.solvedStations.length >= STATIONS.length;
      const pulse = 0.16 + Math.sin(this.animClock * 4) * 0.07;
      this.coreGlow.setFillStyle(allOnline ? 3462041 : 2282478, allOnline ? 0.34 + pulse : pulse);
    }
    drawTerminalScreens() {
      const g = this.terminalFxGraphics;
      g.clear();
      const nextId = this.solvedStations.length + 1;
      this.stationVisuals.forEach((sv) => {
        const solved = this.solvedStations.includes(sv.id);
        const isNext = sv.id === nextId;
        const sx = sv.x - 36;
        const sy = FLOOR_Y - 150;
        const sw = 72;
        const sh = 46;
        if (solved || isNext) {
          const waveColor = solved ? 7268279 : 6809849;
          const barColor = solved ? 3462041 : 2282478;
          g.lineStyle(2.2, waveColor, 0.9);
          g.beginPath();
          const steps = 16;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const wx = sx + 4 + t * (sw - 8);
            const freq = solved ? 7.5 : 5.5;
            const amp = solved ? 9 : 11;
            const wy = sy + sh * 0.5 + Math.sin(t * freq + this.animClock * (solved ? 6 : 4.5) + sv.id) * amp;
            if (i === 0) g.moveTo(wx, wy);
            else g.lineTo(wx, wy);
          }
          g.strokePath();
          const scanY = sy + 2 + (this.animClock * 26 + sv.id * 11) % (sh - 4);
          g.lineStyle(2, 16777215, 0.25);
          g.beginPath();
          g.moveTo(sx + 2, scanY);
          g.lineTo(sx + sw - 2, scanY);
          g.strokePath();
          if (Math.floor(this.animClock * 2.5 + sv.id) % 2 === 0) {
            g.fillStyle(barColor, 0.9);
            g.fillRect(sx + sw - 12, sy + sh - 10, 7, 5);
          }
          if (isNext) {
            const ringR = 54 + Math.sin(this.animClock * 4.5) * 10;
            g.lineStyle(3, 2282478, 0.55 + Math.sin(this.animClock * 4.5) * 0.25);
            g.strokeEllipse(sv.x, FLOOR_Y + 2, ringR * 2, 24);
          }
        } else {
          const scanY = sy + 4 + (this.animClock * 12 + sv.id * 7) % (sh - 8);
          g.lineStyle(1.5, 16096779, 0.3);
          g.beginPath();
          g.moveTo(sx + 4, scanY);
          g.lineTo(sx + sw - 4, scanY);
          g.strokePath();
          if (Math.floor(this.animClock * 1.6 + sv.id) % 2 === 0) {
            g.fillStyle(16478597, 0.85);
            g.fillCircle(sx + sw - 10, sy + 9, 3.5);
          }
        }
      });
    }
    drawParticlesAndCoreFx() {
      const g = this.fxGraphics;
      g.clear();
      const coreX = 3160;
      const coreY = FLOOR_Y - 140;
      const allOnline = this.solvedStations.length >= STATIONS.length;
      const arcColor = allOnline ? 3462041 : 2282478;
      const rot1 = this.animClock * (allOnline ? 2.4 : 1.1);
      const rot2 = -this.animClock * (allOnline ? 1.8 : 0.8);
      g.lineStyle(3.5, arcColor, allOnline ? 0.85 : 0.45);
      g.beginPath();
      g.arc(coreX, coreY, 96, rot1, rot1 + 1.4);
      g.strokePath();
      g.beginPath();
      g.arc(coreX, coreY, 96, rot1 + Math.PI, rot1 + Math.PI + 1.4);
      g.strokePath();
      g.lineStyle(2.5, 6809849, allOnline ? 0.75 : 0.3);
      g.beginPath();
      g.arc(coreX, coreY, 122, rot2, rot2 + 1.1);
      g.strokePath();
      for (const p of this.particles) {
        const alpha = import_phaser.default.Math.Clamp(p.life / p.maxLife, 0, 1);
        if (p.kind === "ring") {
          g.lineStyle(4 * alpha, p.color, alpha * 0.9);
          g.strokeCircle(p.x, p.y, p.radius);
        } else if (p.kind === "mote") {
          g.fillStyle(p.color, alpha * 0.45);
          g.fillCircle(p.x, p.y, p.radius * 2.1);
          g.fillStyle(16777215, alpha * 0.7);
          g.fillCircle(p.x, p.y, p.radius * 0.8);
        } else if (p.kind === "confetti") {
          const w = p.radius * 1.6;
          const h = p.radius * (0.45 + Math.abs(Math.cos(p.rot ?? 0)) * 0.65);
          g.fillStyle(p.color, alpha);
          g.fillRect(p.x - w * 0.5, p.y - h * 0.5, w, h);
          g.fillStyle(16777215, alpha * 0.45);
          g.fillRect(p.x - w * 0.35, p.y - h * 0.35, w * 0.4, h * 0.4);
        } else if (p.kind === "dust") {
          g.fillStyle(p.color, alpha * 0.55);
          g.fillCircle(p.x, p.y, p.radius);
        } else {
          g.fillStyle(p.color, alpha);
          g.fillCircle(p.x, p.y, p.radius);
          g.fillStyle(16777215, alpha * 0.75);
          g.fillCircle(p.x, p.y, p.radius * 0.45);
        }
      }
    }
    drawFluctuationLighting() {
      const g = this.fluctuationOverlay;
      g.clear();
      if (this.screen !== "playing") return;
      if (this.fluctuationWarning) {
        const warnPulse = 0.5 + 0.5 * Math.sin(this.animClock * 9);
        g.fillStyle(15680580, 0.04 + warnPulse * 0.07);
        g.fillRect(0, 0, WORLD_WIDTH, BASE_HEIGHT + 80);
        for (let lx = 260; lx < WORLD_WIDTH; lx += 520) {
          g.fillStyle(15680580, 0.22 * warnPulse);
          g.fillCircle(lx, 86, 52);
          g.fillStyle(16557477, 0.7 * warnPulse);
          g.fillCircle(lx, 86, 12);
        }
        return;
      }
      if (!this.fluctuationActive) return;
      const elapsed = FLUCTUATION_DURATION_SEC - this.fluctuationRemaining;
      const fadeIn = import_phaser.default.Math.Clamp(elapsed / 0.35, 0, 1);
      const fadeOut = import_phaser.default.Math.Clamp(this.fluctuationRemaining / 0.45, 0, 1);
      const envelope = Math.min(fadeIn, fadeOut);
      const gentleFlicker = (0.28 + Math.sin(this.animClock * 10) * 0.04) * envelope;
      g.fillStyle(264984, gentleFlicker);
      g.fillRect(0, 0, WORLD_WIDTH, BASE_HEIGHT + 80);
      const redStrobe = 0.5 + 0.5 * Math.sin(this.animClock * 14);
      g.fillStyle(14427686, (0.07 + redStrobe * 0.14) * envelope);
      g.fillRect(0, 0, WORLD_WIDTH, BASE_HEIGHT + 80);
      for (let lx = 260; lx < WORLD_WIDTH; lx += 520) {
        const phase = 0.5 + 0.5 * Math.sin(this.animClock * 14 + lx / 520 * 0.8);
        const coneAlpha = (0.08 + phase * 0.18) * envelope;
        g.fillStyle(15680580, coneAlpha);
        g.fillTriangle(lx - 18, 88, lx + 18, 88, lx + 150, FLOOR_Y);
        g.fillTriangle(lx - 18, 88, lx + 150, FLOOR_Y, lx - 150, FLOOR_Y);
        g.fillStyle(15680580, (0.22 + phase * 0.32) * envelope);
        g.fillCircle(lx, 84, 72);
        g.fillStyle(16731501, (0.55 + phase * 0.45) * envelope);
        g.fillCircle(lx, 84, 18);
        g.fillStyle(16777215, (0.5 + phase * 0.5) * envelope);
        g.fillCircle(lx, 84, 7);
      }
      g.fillStyle(3718648, 0.14 * envelope);
      g.fillCircle(this.p1.x, this.p1.y - 95, 220);
      g.fillStyle(6809849, 0.12 * envelope);
      g.fillCircle(this.p1.x, this.p1.y - 95, 130);
      g.fillStyle(16498468, 0.14 * envelope);
      g.fillCircle(this.p2.x, this.p2.y - 95, 220);
      g.fillStyle(16639626, 0.12 * envelope);
      g.fillCircle(this.p2.x, this.p2.y - 95, 130);
      const nextCfg = STATIONS.find((s) => !this.solvedStations.includes(s.id));
      if (nextCfg) {
        g.fillStyle(3462041, 0.15 * envelope);
        g.fillCircle(nextCfg.worldX, FLOOR_Y - 120, 185);
      }
    }
    updateStationPrompts() {
      const p1Near = this.findNearestStation(this.p1.x);
      const p2Near = this.findNearestStation(this.p2.x);
      const nextId = this.solvedStations.length + 1;
      const bobOffset = Math.sin(this.animClock * 5) * 4;
      this.stationVisuals.forEach((sv) => {
        const show = this.screen === "playing" && this.activeStationId === null && (p1Near === sv.id || p2Near === sv.id);
        sv.promptBg.setVisible(show);
        sv.promptText.setVisible(show);
        if (show) {
          const solved = this.solvedStations.includes(sv.id);
          const locked = sv.id > nextId;
          let text;
          let strokeColor;
          if (solved) {
            text = this.isCoarsePointer ? "\u2713 ONLINE \u2014 TAP TO VIEW" : "\u2713 ONLINE \u2014 [E]/[ENTER] VIEW";
            strokeColor = 3462041;
          } else if (locked) {
            text = `\u{1F512} SOLVE STATION ${sv.id - 1} FIRST`;
            strokeColor = 16096779;
          } else {
            text = this.isCoarsePointer ? "\u25B6 TAP TO OPEN TERMINAL" : "\u25B6 PRESS [E] or [ENTER] OPEN";
            strokeColor = 2282478;
          }
          sv.promptText.setText(text);
          const targetW = Math.max(290, sv.promptText.width + 28);
          sv.promptBg.setSize(targetW, 40);
          sv.promptBg.setStrokeStyle(2.5, strokeColor, 0.95);
          sv.promptBg.setPosition(sv.x, FLOOR_Y - 228 + bobOffset);
          sv.promptText.setPosition(sv.x, FLOOR_Y - 228 + bobOffset);
        }
      });
    }
    updateDirectionalGuides() {
      const nextCfg = STATIONS.find((s) => !this.solvedStations.includes(s.id));
      const showGuide = this.screen === "playing" && this.activeStationId === null && !!nextCfg;
      this.beaconContainer.setVisible(showGuide);
      this.beaconBeam.setVisible(showGuide);
      if (!showGuide || !nextCfg) {
        this.edgePointerContainer.setVisible(false);
        return;
      }
      const bounce = Math.sin(this.animClock * 5.2) * 9;
      this.beaconContainer.setPosition(nextCfg.worldX, FLOOR_Y - 348 + bounce);
      this.beaconText.setText(`\u25BC NEXT: ST-0${nextCfg.id}`);
      this.beaconBeam.setPosition(nextCfg.worldX, FLOOR_Y - 190);
      this.beaconBeam.setAlpha(0.06 + Math.sin(this.animClock * 4) * 0.03);
      const cam = this.cameras.main;
      const viewLeft = cam.scrollX;
      const viewRight = cam.scrollX + cam.width / cam.zoom;
      const margin = 90;
      if (nextCfg.worldX > viewRight - margin) {
        this.edgePointerContainer.setVisible(true);
        this.edgePointerText.setText(`NEXT: ST-0${nextCfg.id} \u2192`);
        const pulseX = Math.sin(this.animClock * 6) * 6;
        this.edgePointerContainer.setPosition(this.scale.width - 135 + pulseX, this.scale.height * 0.52);
      } else if (nextCfg.worldX < viewLeft + margin) {
        this.edgePointerContainer.setVisible(true);
        this.edgePointerText.setText(`\u2190 NEXT: ST-0${nextCfg.id}`);
        const pulseX = Math.sin(this.animClock * 6) * 6;
        this.edgePointerContainer.setPosition(135 + pulseX, this.scale.height * 0.52);
      } else {
        this.edgePointerContainer.setVisible(false);
      }
    }
    getStateSnapshot() {
      return {
        screen: this.screen,
        score: this.solvedStations.length * 200,
        lives: 1,
        timeRemainingSec: Math.round(this.timeRemainingSec * 10) / 10,
        solvedStations: [...this.solvedStations],
        unlockedCodes: STATIONS.filter((s) => this.solvedStations.includes(s.id)).map((s) => s.codeChar),
        activeStationId: this.activeStationId,
        fluctuationActive: this.fluctuationActive,
        fluctuationWarning: this.fluctuationWarning,
        fluctuationWarningSec: Math.round(this.fluctuationWarningSec * 10) / 10,
        lockoutRemainingSec: Math.round(this.ui.getLockoutRemaining() * 10) / 10,
        totalAttempts: this.totalAttempts,
        correctAttempts: this.correctAttempts,
        player: {
          x: Math.round(this.p1?.x ?? 240),
          y: Math.round(this.p1?.y ?? FLOOR_Y),
          facing: this.p1Facing,
          nearStationId: this.p1 ? this.findNearestStation(this.p1.x) : null
        },
        player2: {
          x: Math.round(this.p2?.x ?? 330),
          y: Math.round(this.p2?.y ?? FLOOR_Y),
          facing: this.p2Facing,
          nearStationId: this.p2 ? this.findNearestStation(this.p2.x) : null
        }
      };
    }
    registerGameHandle() {
      const scene = this;
      window.game = {
        get state() {
          return scene.getStateSnapshot();
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 60));
          const stepDt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            scene.stepSimulation(stepDt);
          }
        },
        pause() {
          scene.paused = true;
        },
        resume() {
          scene.paused = false;
        },
        startGame() {
          scene.startMission();
        },
        openStation(stationId) {
          scene.openStation(stationId);
        },
        solveStationForTest(stationId) {
          scene.onStationSolved(stationId);
        },
        triggerFluctuation() {
          scene.triggerFluctuation();
        }
      };
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/ui.ts
  var UIController = class extends eventemitter3_default {
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    missionGuideRow = document.getElementById("mission-guide-row");
    hudTimer = document.getElementById("hud-timer");
    hudCodes = document.getElementById("hud-codes");
    hudProgress = document.getElementById("hud-progress");
    hudStepTag = document.getElementById("hud-step-tag");
    hudObjectiveText = document.getElementById("hud-objective-text");
    hudDirPill = document.getElementById("hud-dir-pill");
    hudControls = document.getElementById("hud-controls");
    fluctuationBanner = document.getElementById("fluctuation-banner");
    btnMute = document.getElementById("btn-mute");
    btnVocab = document.getElementById("btn-vocab");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    terminalOverlay = document.getElementById("terminal-overlay");
    terminalCard = document.querySelector("#terminal-overlay .terminal-card");
    termBadge = document.getElementById("term-badge");
    termTitle = document.getElementById("term-title");
    termSub = document.getElementById("term-sub");
    termBody = document.getElementById("term-body");
    termFeedback = document.getElementById("term-feedback");
    termActions = document.getElementById("term-actions");
    btnTermClose = document.getElementById("btn-term-close");
    btnTermVocab = document.getElementById("btn-term-vocab");
    vocabOverlay = document.getElementById("vocab-overlay");
    vocabGrid = document.getElementById("vocab-grid");
    btnVocabClose = document.getElementById("btn-vocab-close");
    confettiLayer = document.getElementById("confetti-layer");
    endOverlay = document.getElementById("end-overlay");
    endBadge = document.getElementById("end-badge");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    statTime = document.getElementById("stat-time");
    statAccuracy = document.getElementById("stat-accuracy");
    statCode = document.getElementById("stat-code");
    btnRestart = document.getElementById("btn-restart");
    currentStationId = null;
    vocabOpen = false;
    codeGateCleared = /* @__PURE__ */ new Set();
    lockoutRemaining = 0;
    lockoutTotal = 3;
    isCoarsePointer = false;
    // Per-station wrong-attempt counter (answers only revealed after >= 2 wrong attempts)
    stationWrongAttempts = {};
    // Per-station transient selections
    s1Choices = {};
    s2Choices = {};
    s3Choices = {};
    s4Principle = "";
    s4Calc = "";
    s4Calc2 = "";
    s4Friction = "";
    s5Sequence = [];
    s5Choices = {};
    s6Choices = {};
    constructor() {
      super();
      this.isCoarsePointer = !!window.matchMedia?.("(pointer: coarse)").matches;
      this.bindStaticEvents();
      this.initCodeSlots();
      this.initVocabGlossary();
      this.updateControlCopy();
    }
    bindStaticEvents() {
      this.btnStart.addEventListener("click", () => {
        this.emit("playClick");
        this.emit("startMission");
      });
      this.btnRestart.addEventListener("click", () => {
        this.emit("playClick");
        this.codeGateCleared.clear();
        this.resetSelections();
        this.emit("restartMission");
      });
      this.btnTermClose.addEventListener("click", () => {
        this.emit("playClick");
        this.closeTerminal();
      });
      this.btnMute.addEventListener("click", () => {
        this.emit("toggleMute");
      });
      this.btnVocab.addEventListener("click", () => {
        this.emit("playClick");
        this.toggleVocab();
      });
      this.btnTermVocab.addEventListener("click", () => {
        this.emit("playClick");
        this.openVocab();
      });
      this.btnVocabClose.addEventListener("click", () => {
        this.emit("playClick");
        this.closeVocab();
      });
      this.vocabOverlay.addEventListener("click", (e) => {
        if (e.target === this.vocabOverlay) {
          this.emit("playClick");
          this.closeVocab();
        }
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          if (this.vocabOpen) {
            this.closeVocab();
          } else if (this.currentStationId !== null) {
            this.closeTerminal();
          }
        }
      });
    }
    initVocabGlossary() {
      this.vocabGrid.innerHTML = "";
      VOCAB_TERMS.forEach((item) => {
        const card = document.createElement("div");
        card.className = "vocab-item";
        card.innerHTML = `
        <div class="vocab-term-row">
          <div class="vocab-term">${item.term}</div>
          <span class="vocab-tag">${item.tag}</span>
        </div>
        <div class="vocab-def">${item.definition}</div>
        <div class="vocab-ex"><strong>Example:</strong> ${item.example}</div>
      `;
        this.vocabGrid.appendChild(card);
      });
    }
    openVocab() {
      this.vocabOpen = true;
      this.vocabOverlay.classList.add("visible");
    }
    closeVocab() {
      this.vocabOpen = false;
      this.vocabOverlay.classList.remove("visible");
    }
    toggleVocab() {
      if (this.vocabOpen) this.closeVocab();
      else this.openVocab();
    }
    isVocabOpen() {
      return this.vocabOpen;
    }
    updateControlCopy() {
      if (this.isCoarsePointer) {
        this.hudControls.innerHTML = '<span><span class="p1-tag">Touch Controls:</span> Tap floor to walk \u2022 Tap glowing station to open terminal</span>';
      }
    }
    initCodeSlots() {
      this.hudCodes.innerHTML = "";
      STATIONS.forEach((st) => {
        const slot = document.createElement("div");
        slot.className = "code-slot";
        slot.id = `code-slot-${st.id}`;
        slot.textContent = "?";
        slot.title = `Station ${st.id} Code`;
        this.hudCodes.appendChild(slot);
      });
    }
    setMutedLabel(muted) {
      this.btnMute.textContent = muted ? "\u{1F507} MUTE" : "\u{1F50A} SFX";
    }
    resetSelections() {
      this.s1Choices = {};
      this.s2Choices = {};
      this.s3Choices = {};
      this.s4Principle = "";
      this.s4Calc = "";
      this.s4Calc2 = "";
      this.s4Friction = "";
      this.s5Sequence = [];
      this.s5Choices = {};
      this.s6Choices = {};
      this.stationWrongAttempts = {};
      this.lockoutRemaining = 0;
      this.closeVocab();
    }
    syncState(state) {
      const playing = state.screen === "playing";
      this.hudTop.classList.toggle("visible", playing);
      this.hudBottom.classList.toggle("visible", playing);
      this.missionGuideRow.classList.toggle("visible", playing);
      this.titleOverlay.classList.toggle("visible", state.screen === "title");
      this.endOverlay.classList.toggle("visible", state.screen === "victory" || state.screen === "gameover");
      if (state.screen === "victory" || state.screen === "gameover") {
        this.terminalOverlay.classList.remove("visible");
        this.closeVocab();
        this.currentStationId = null;
        this.renderEndScreen(state);
      }
      const secs = Math.max(0, Math.ceil(state.timeRemainingSec));
      const mm = String(Math.floor(secs / 60)).padStart(2, "0");
      const ss = String(secs % 60).padStart(2, "0");
      this.hudTimer.textContent = `${mm}:${ss}`;
      this.hudTimer.classList.toggle("warning", secs <= 300 && secs > 60);
      this.hudTimer.classList.toggle("danger", secs <= 60);
      const nextStationId = state.solvedStations.length + 1;
      STATIONS.forEach((st) => {
        const el = document.getElementById(`code-slot-${st.id}`);
        if (!el) return;
        const solved = state.solvedStations.includes(st.id);
        el.textContent = solved ? st.codeChar : "?";
        el.classList.toggle("unlocked", solved);
        el.classList.toggle("active-target", !solved && st.id === nextStationId);
      });
      this.hudProgress.textContent = `${state.solvedStations.length} / ${STATIONS.length}`;
      const nextCfg = STATIONS.find((s) => !state.solvedStations.includes(s.id));
      if (nextCfg) {
        this.hudStepTag.textContent = `STEP ${nextCfg.id} OF ${STATIONS.length}`;
        const atTarget = state.player.nearStationId === nextCfg.id || state.player2.nearStationId === nextCfg.id;
        const openPrompt = this.isCoarsePointer ? "Tap the terminal to OPEN!" : "Press [E] or [ENTER] to OPEN!";
        if (atTarget) {
          this.hudObjectiveText.textContent = `At Station ${nextCfg.id} (${nextCfg.shortName}) \u2014 ${openPrompt}`;
          this.hudDirPill.textContent = "\u25BC OPEN NOW";
        } else {
          const midX = (state.player.x + state.player2.x) * 0.5;
          const goRight = nextCfg.worldX >= midX;
          this.hudObjectiveText.textContent = `Go to Station ${nextCfg.id}: ${nextCfg.shortName}`;
          this.hudDirPill.textContent = goRight ? "GO RIGHT \u2192" : "\u2190 GO LEFT";
        }
      } else {
        this.hudStepTag.textContent = `${STATIONS.length} / ${STATIONS.length} ONLINE`;
        this.hudObjectiveText.textContent = `All ${STATIONS.length} Stations Online \u2014 Facility Power Restored!`;
        this.hudDirPill.textContent = "\u26A1 COMPLETE";
      }
      if (playing && state.fluctuationActive) {
        this.fluctuationBanner.textContent = "\u{1F6A8} BLACKOUT FLUCTUATION \u2014 EMERGENCY ALARM & RED LIGHTS ACTIVE";
        this.fluctuationBanner.classList.add("visible", "alarm-active");
        this.fluctuationBanner.classList.remove("warning-mode");
      } else if (playing && state.fluctuationWarning) {
        const warnSec = Math.max(1, Math.ceil(state.fluctuationWarningSec));
        this.fluctuationBanner.textContent = `\u26A0 POWER DIP IN ${warnSec}s \u2014 EMERGENCY LIGHTS STANDING BY`;
        this.fluctuationBanner.classList.add("visible", "warning-mode");
        this.fluctuationBanner.classList.remove("alarm-active");
      } else {
        this.fluctuationBanner.classList.remove("visible", "warning-mode", "alarm-active");
      }
    }
    tickLockout(dt) {
      if (this.lockoutRemaining <= 0) return;
      this.lockoutRemaining = Math.max(0, this.lockoutRemaining - dt);
      const fill = document.getElementById("lockout-bar-fill");
      const secLabel = document.getElementById("lockout-sec-label");
      if (fill) {
        fill.style.width = `${this.lockoutRemaining / this.lockoutTotal * 100}%`;
      }
      if (secLabel) {
        secLabel.textContent = `${Math.ceil(this.lockoutRemaining)}s`;
      }
      if (this.lockoutRemaining <= 0) {
        const verifyBtn = document.getElementById("btn-verify");
        if (verifyBtn) verifyBtn.disabled = false;
        if (secLabel) secLabel.textContent = "Ready \u2014 Try Again!";
      }
    }
    getLockoutRemaining() {
      return this.lockoutRemaining;
    }
    openTerminal(stationId, solvedStations, coopBoost) {
      const cfg = STATIONS.find((s) => s.id === stationId);
      if (!cfg) return;
      this.currentStationId = stationId;
      this.terminalCard?.classList.remove("celebrate-surge");
      this.terminalOverlay.classList.add("visible");
      this.termFeedback.className = "feedback-box";
      this.termFeedback.innerHTML = "";
      this.termBadge.innerHTML = cfg.solTag + (coopBoost ? '<span class="coop-boost-pill">\u26A1 CO-OP TEAM BOOST</span>' : "");
      this.termTitle.textContent = cfg.fullTitle;
      this.termSub.textContent = cfg.subtitle;
      if (solvedStations.includes(stationId)) {
        this.renderAlreadySolved(cfg);
        return;
      }
      if (stationId > 1 && !solvedStations.includes(stationId - 1)) {
        this.termBody.innerHTML = `
        <div class="blueprint-box" style="border-color: var(--amber);">
          <div style="font-size:21px;font-weight:700;color:#fbbf24;margin-bottom:8px;">
            \u{1F512} TERMINAL LOCKED \u2014 SOLVE STATION ${stationId - 1} FIRST
          </div>
          <p style="font-size:18px;color:#e6f4ff;line-height:1.5;">
            Walk back to <strong>Station ${stationId - 1}</strong> and solve its energy challenge to unlock the security code for this console.
          </p>
        </div>
      `;
        this.termActions.innerHTML = "";
        return;
      }
      if (cfg.requiredCode && !this.codeGateCleared.has(stationId)) {
        this.renderAccessCodeGate(cfg);
        return;
      }
      this.renderPuzzleBody(cfg);
    }
    closeTerminal() {
      this.terminalOverlay.classList.remove("visible");
      this.terminalCard?.classList.remove("celebrate-surge");
      this.currentStationId = null;
      this.emit("closeTerminal");
    }
    renderAlreadySolved(cfg) {
      this.termBody.innerHTML = `
      <div class="blueprint-box" style="border-color: var(--emerald);">
        <div style="font-size:22px;font-weight:700;color:#6ee7b7;margin-bottom:8px;">
          \u2713 STATION ${cfg.id} ONLINE \u2014 CIRCUIT ENERGIZED
        </div>
        <p style="font-size:18px;color:#d1fae5;line-height:1.5;">
          Override Code Character Recovered: <strong style="font-family:var(--font-mono);font-size:26px;color:#fff;margin-left:6px;">[ ${cfg.codeChar} ]</strong>
        </p>
      </div>
    `;
      this.termActions.innerHTML = "";
    }
    renderAccessCodeGate(cfg) {
      const options = getAccessCodeDistractors(cfg.requiredCode);
      this.termBody.innerHTML = `
      <div class="direction-callout">
        DIRECTION: Look at the green <strong>Grid Code</strong> bar at the top of the screen and click the code unlocked at Station ${cfg.id - 1}.
      </div>
      <div class="blueprint-box">
        <div style="font-size:20px;font-weight:700;color:#67e8f9;margin-bottom:10px;">
          \u{1F510} SECURITY OVERRIDE \u2014 ENTER STATION ${cfg.id - 1} CODE
        </div>
        <div class="options-grid" id="code-gate-grid"></div>
      </div>
    `;
      const grid = document.getElementById("code-gate-grid");
      options.forEach((ch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card";
        btn.style.fontFamily = "var(--font-mono)";
        btn.style.fontSize = "28px";
        btn.textContent = ch;
        btn.addEventListener("click", () => {
          if (this.lockoutRemaining > 0) return;
          this.emit("playClick");
          if (ch === cfg.requiredCode) {
            this.codeGateCleared.add(cfg.id);
            this.emit("playMiniChime");
            this.termFeedback.className = "feedback-box";
            this.renderPuzzleBody(cfg);
          } else {
            this.handleWrongAttempt(
              cfg.id,
              `Code "${ch}" did not match. Look up at the glowing green Grid Code slot for Station ${cfg.id - 1} and try again!`,
              `Check the top Grid Code bar \u2014 Station ${cfg.id - 1} unlocked code "${cfg.requiredCode}". Select "${cfg.requiredCode}" to open the terminal!`
            );
          }
        });
        grid.appendChild(btn);
      });
      this.termActions.innerHTML = "";
    }
    renderPuzzleBody(cfg) {
      this.termBody.innerHTML = "";
      this.termActions.innerHTML = "";
      if (cfg.id === 1) this.renderStation1();
      else if (cfg.id === 2) this.renderStation2();
      else if (cfg.id === 3) this.renderStation3();
      else if (cfg.id === 4) this.renderStation4();
      else if (cfg.id === 5) this.renderStation5();
      else if (cfg.id === 6) this.renderStation6();
    }
    renderStation1() {
      const wrap = document.createElement("div");
      const dir = document.createElement("div");
      dir.className = "direction-callout";
      dir.textContent = `DIRECTION: Choose Kinetic (KE = motion) or Potential (PE = stored) for all ${STATION_1_SCENARIOS.length} items, then click Verify & Unlock Code.`;
      wrap.appendChild(dir);
      STATION_1_SCENARIOS.forEach((sc) => {
        const row = document.createElement("div");
        row.className = "scenario-row";
        row.innerHTML = `<div class="scenario-text"><strong>${sc.label}:</strong> ${sc.desc}</div>`;
        const group = document.createElement("div");
        group.className = "choice-group";
        ["KE", "PE"].forEach((val) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn" + (this.s1Choices[sc.id] === val ? " selected" : "");
          btn.textContent = val === "KE" ? "Kinetic (KE)" : "Potential (PE)";
          btn.addEventListener("click", () => {
            this.emit("playClick");
            this.s1Choices[sc.id] = val;
            this.renderStation1();
          });
          group.appendChild(btn);
        });
        row.appendChild(group);
        wrap.appendChild(row);
      });
      this.termBody.innerHTML = "";
      this.termBody.appendChild(wrap);
      this.termActions.innerHTML = "";
      this.addVerifyButton(() => {
        const unanswered = STATION_1_SCENARIOS.some((s) => !this.s1Choices[s.id]);
        if (unanswered) {
          this.showInlineInfo(`Select Kinetic (KE) or Potential (PE) for all ${STATION_1_SCENARIOS.length} scenarios first.`);
          return;
        }
        const correctCount = STATION_1_SCENARIOS.filter((s) => this.s1Choices[s.id] === s.answer).length;
        if (correctCount === STATION_1_SCENARIOS.length) {
          this.completeStation(
            1,
            "Spot on! Potential Energy (PE) is stored due to height or tension (coaster at peak, compressed spring, stretched band), while Kinetic Energy (KE) is energy of motion (rolling cart, spinning wind fan)."
          );
        } else {
          const answerKey = STATION_1_SCENARIOS.map((s) => `${s.label} = ${s.answer}`).join(" \u2022 ");
          this.handleWrongAttempt(
            1,
            `You got ${correctCount} of ${STATION_1_SCENARIOS.length} right! Hint: Ask yourself \u2014 is the object actively MOVING (KE) or is energy STORED while held still (PE)? Open \u{1F4D6} Vocab if you want a quick refresher.`,
            `<strong>Answer Guide:</strong> ${answerKey}.<br>Kinetic Energy (KE) = motion; Potential Energy (PE) = stored energy from height or stretching/compressing.`
          );
        }
      });
    }
    renderStation2() {
      const wrap = document.createElement("div");
      const dir = document.createElement("div");
      dir.className = "direction-callout";
      dir.textContent = `DIRECTION: Use the kinetic energy formula to solve all ${STATION_2_PROBLEMS.length} calculations (square velocity first!), then click Verify & Unlock Code.`;
      wrap.appendChild(dir);
      const formula = document.createElement("div");
      formula.className = "formula-banner";
      formula.textContent = "FORMULA:  KE = \xBD \xD7 m \xD7 v\xB2   (Joules)";
      wrap.appendChild(formula);
      STATION_2_PROBLEMS.forEach((prob, idx) => {
        const box = document.createElement("div");
        box.className = "blueprint-box";
        box.innerHTML = `
        <div style="font-size:18px;color:#f0f9ff;margin-bottom:8px;line-height:1.4;">
          <strong>Calculation ${idx + 1}:</strong> ${prob.prompt}
        </div>
        <div style="font-family:var(--font-mono);font-size:16px;color:#67e8f9;margin-bottom:10px;">
          GIVEN: ${prob.given}
        </div>
      `;
        const grid = document.createElement("div");
        grid.className = "options-grid";
        prob.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "option-card" + (this.s2Choices[prob.id] === opt ? " selected" : "");
          btn.textContent = opt;
          btn.addEventListener("click", () => {
            this.emit("playClick");
            this.s2Choices[prob.id] = opt;
            this.renderStation2();
          });
          grid.appendChild(btn);
        });
        box.appendChild(grid);
        wrap.appendChild(box);
      });
      this.termBody.innerHTML = "";
      this.termBody.appendChild(wrap);
      this.termActions.innerHTML = "";
      this.addVerifyButton(() => {
        const unanswered = STATION_2_PROBLEMS.some((p) => !this.s2Choices[p.id]);
        if (unanswered) {
          this.showInlineInfo(`Choose an answer for all ${STATION_2_PROBLEMS.length} kinetic energy problems first.`);
          return;
        }
        const wrongProbs = STATION_2_PROBLEMS.filter((p) => this.s2Choices[p.id] !== p.answer);
        const correctCount = STATION_2_PROBLEMS.length - wrongProbs.length;
        if (wrongProbs.length === 0) {
          this.completeStation(
            2,
            "Exact calculations! 18 J, 25 J, 12 J, and 4\xD7 when velocity doubles \u2014 squaring velocity (v\xB2) has the biggest effect on kinetic energy!"
          );
        } else {
          const revealText = wrongProbs.map((p) => p.explanation).join("<br>");
          this.handleWrongAttempt(
            2,
            `You got ${correctCount} of ${STATION_2_PROBLEMS.length} right! Hint: Follow order of operations \u2014 square velocity (v \xD7 v) first, then multiply by \xBD and mass. Check how squaring affects doubled speed!`,
            `<strong>Step-by-Step Answer Guide:</strong><br>${revealText}`
          );
        }
      });
    }
    renderStation3() {
      const wrap = document.createElement("div");
      const dir = document.createElement("div");
      dir.className = "direction-callout";
      dir.textContent = `DIRECTION: Pick the matching energy transformation (Input \u2192 Output) for all ${STATION_3_DEVICES.length} devices, then click Verify & Unlock Code.`;
      wrap.appendChild(dir);
      STATION_3_DEVICES.forEach((dev) => {
        const box = document.createElement("div");
        box.className = "blueprint-box";
        box.innerHTML = `<div style="font-size:19px;font-weight:700;color:#67e8f9;margin-bottom:10px;">\u26A1 ${dev.device}</div>`;
        const group = document.createElement("div");
        group.className = "choice-group";
        dev.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn" + (this.s3Choices[dev.id] === opt ? " selected" : "");
          btn.textContent = opt;
          btn.addEventListener("click", () => {
            this.emit("playClick");
            this.s3Choices[dev.id] = opt;
            this.renderStation3();
          });
          group.appendChild(btn);
        });
        box.appendChild(group);
        wrap.appendChild(box);
      });
      this.termBody.innerHTML = "";
      this.termBody.appendChild(wrap);
      this.addVerifyButton(() => {
        const unanswered = STATION_3_DEVICES.some((d) => !this.s3Choices[d.id]);
        if (unanswered) {
          this.showInlineInfo(`Select an energy transformation for all ${STATION_3_DEVICES.length} devices first.`);
          return;
        }
        const correctCount = STATION_3_DEVICES.filter((d) => this.s3Choices[d.id] === d.answer).length;
        if (correctCount === STATION_3_DEVICES.length) {
          this.completeStation(
            3,
            "All 5 circuits aligned! You traced radiant, electrical, thermal, chemical, and mechanical transformations like seasoned energy engineers."
          );
        } else {
          const answerKey = STATION_3_DEVICES.map((d) => `${d.device}: ${d.answer}`).join("<br>");
          this.handleWrongAttempt(
            3,
            `You got ${correctCount} of ${STATION_3_DEVICES.length} right! Hint: Trace what energy form goes IN (light, electricity, fuel/battery chemical) and what useful output comes OUT (heat, motion, light, electricity).`,
            `<strong>Transformation Answer Guide:</strong><br>${answerKey}`
          );
        }
      });
    }
    renderStation4() {
      const wrap = document.createElement("div");
      wrap.innerHTML = `
      <div class="direction-callout">
        DIRECTION: Answer all 4 parts (A\u2013D) using the Law of Conservation of Energy (Total Energy = PE + KE), then click Verify &amp; Unlock Code.
      </div>
      <div class="energy-bars">
        <div class="ebar-col">
          <div class="ebar-fill" style="height:82px;background:linear-gradient(180deg,#22d3ee,#0284c7);"></div>
          <div class="ebar-label">Total: 100 J</div>
        </div>
        <div class="ebar-col">
          <div class="ebar-fill" style="height:30px;background:linear-gradient(180deg,#f59e0b,#d97706);"></div>
          <div class="ebar-label">PE: 35 J</div>
        </div>
        <div class="ebar-col">
          <div class="ebar-fill" style="height:52px;background:linear-gradient(180deg,#34d399,#059669);border:2px dashed #fff;"></div>
          <div class="ebar-label">KE: ? J</div>
        </div>
      </div>
    `;
      const boxA = document.createElement("div");
      boxA.className = "blueprint-box";
      boxA.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part A: ${STATION_4_DATA.principleQuestion}</div>`;
      const listA = document.createElement("div");
      listA.style.display = "flex";
      listA.style.flexDirection = "column";
      listA.style.gap = "9px";
      STATION_4_DATA.principleOptions.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn" + (this.s4Principle === opt ? " selected" : "");
        btn.style.textAlign = "left";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          this.emit("playClick");
          this.s4Principle = opt;
          this.renderStation4();
        });
        listA.appendChild(btn);
      });
      boxA.appendChild(listA);
      wrap.appendChild(boxA);
      const boxB = document.createElement("div");
      boxB.className = "blueprint-box";
      boxB.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part B: ${STATION_4_DATA.calcQuestion}</div>`;
      const gridB = document.createElement("div");
      gridB.className = "options-grid";
      STATION_4_DATA.calcOptions.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card" + (this.s4Calc === opt ? " selected" : "");
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          this.emit("playClick");
          this.s4Calc = opt;
          this.renderStation4();
        });
        gridB.appendChild(btn);
      });
      boxB.appendChild(gridB);
      wrap.appendChild(boxB);
      const boxC = document.createElement("div");
      boxC.className = "blueprint-box";
      boxC.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part C: ${STATION_4_DATA.calc2Question}</div>`;
      const gridC = document.createElement("div");
      gridC.className = "options-grid";
      STATION_4_DATA.calc2Options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card" + (this.s4Calc2 === opt ? " selected" : "");
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          this.emit("playClick");
          this.s4Calc2 = opt;
          this.renderStation4();
        });
        gridC.appendChild(btn);
      });
      boxC.appendChild(gridC);
      wrap.appendChild(boxC);
      const boxD = document.createElement("div");
      boxD.className = "blueprint-box";
      boxD.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part D: ${STATION_4_DATA.frictionQuestion}</div>`;
      const listD = document.createElement("div");
      listD.style.display = "flex";
      listD.style.flexDirection = "column";
      listD.style.gap = "9px";
      STATION_4_DATA.frictionOptions.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn" + (this.s4Friction === opt ? " selected" : "");
        btn.style.textAlign = "left";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          this.emit("playClick");
          this.s4Friction = opt;
          this.renderStation4();
        });
        listD.appendChild(btn);
      });
      boxD.appendChild(listD);
      wrap.appendChild(boxD);
      this.termBody.innerHTML = "";
      this.termBody.appendChild(wrap);
      this.termActions.innerHTML = "";
      this.addVerifyButton(() => {
        if (!this.s4Principle || !this.s4Calc || !this.s4Calc2 || !this.s4Friction) {
          this.showInlineInfo("Complete all 4 parts (A, B, C, and D) before verifying.");
          return;
        }
        const checks = [
          this.s4Principle === STATION_4_DATA.principleAnswer,
          this.s4Calc === STATION_4_DATA.calcAnswer,
          this.s4Calc2 === STATION_4_DATA.calc2Answer,
          this.s4Friction === STATION_4_DATA.frictionAnswer
        ];
        const correctCount = checks.filter(Boolean).length;
        if (correctCount === 4) {
          this.completeStation(
            4,
            "Law of Conservation of Energy verified! Total Energy = PE + KE stays 100 J (35 J + 65 J and 80 J + 20 J), and friction converts mechanical energy into thermal and sound energy\u2014never destroying it!"
          );
        } else {
          this.handleWrongAttempt(
            4,
            `You got ${correctCount} of 4 right! Hint: Energy is NEVER created or destroyed. Check that PE + KE = 100 J in Parts B & C, and think about what energy form friction produces in Part D.`,
            `<strong>Conservation Answer Guide:</strong><br>Part A: PE converts to KE while total energy stays constant.<br>Part B: 100 J \u2212 35 J = <strong>65 J</strong>.<br>Part C: 100 J \u2212 20 J = <strong>80 J</strong>.<br>Part D: Mechanical energy transforms into <strong>thermal (heat) and sound energy</strong>.`
          );
        }
      });
    }
    renderStation5() {
      const wrap = document.createElement("div");
      const dir = document.createElement("div");
      dir.className = "direction-callout";
      dir.textContent = "DIRECTION: Order the 4 power plant stages (STEP 1 \u2192 STEP 4), then answer the 2 Energy Transfer questions below and click Route Facility Power.";
      wrap.appendChild(dir);
      const seqHeader = document.createElement("div");
      seqHeader.style.cssText = "font-size:18px;font-weight:700;color:#67e8f9;margin-bottom:8px;";
      seqHeader.textContent = "Part A: Facility Power Transfer Chain";
      wrap.appendChild(seqHeader);
      const slots = document.createElement("div");
      slots.className = "sequence-slots";
      for (let i = 0; i < 4; i++) {
        const nodeId = this.s5Sequence[i];
        const node = STATION_5_NODES.find((n) => n.id === nodeId);
        const slot = document.createElement("div");
        slot.className = "seq-slot" + (node ? " filled" : "");
        slot.innerHTML = node ? `<div style="font-size:13px;color:#67e8f9;font-family:var(--font-mono);">STEP ${i + 1}</div><div style="font-size:17px;">${node.title.replace(/^\d+\.\s*/, "")}</div>` : `<div style="font-size:13px;font-family:var(--font-mono);">STEP ${i + 1}</div><div style="font-size:15px;">[ Empty ]</div>`;
        slots.appendChild(slot);
      }
      wrap.appendChild(slots);
      const grid = document.createElement("div");
      grid.className = "options-grid";
      grid.style.marginBottom = "16px";
      STATION_5_DISPLAY_ORDER.forEach((nodeId) => {
        const node = STATION_5_NODES.find((n) => n.id === nodeId);
        const alreadyPicked = this.s5Sequence.includes(nodeId);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card" + (alreadyPicked ? " selected" : "");
        btn.disabled = alreadyPicked;
        btn.innerHTML = `<div style="font-size:18px;">${node.title.replace(/^\d+\.\s*/, "")}</div><div style="font-size:14px;font-weight:400;color:#cbe2f2;margin-top:5px;line-height:1.3;">${node.role}</div>`;
        btn.addEventListener("click", () => {
          if (alreadyPicked) return;
          this.emit("playClick");
          this.s5Sequence.push(nodeId);
          this.renderStation5();
        });
        grid.appendChild(btn);
      });
      wrap.appendChild(grid);
      STATION_5_TRANSFER_QUESTIONS.forEach((q, idx) => {
        const box = document.createElement("div");
        box.className = "blueprint-box";
        const partLabel = idx === 0 ? "Part B" : "Part C";
        box.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">${partLabel}: ${q.prompt}</div>`;
        const group = document.createElement("div");
        group.className = "choice-group";
        q.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn" + (this.s5Choices[q.id] === opt ? " selected" : "");
          btn.textContent = opt;
          btn.addEventListener("click", () => {
            this.emit("playClick");
            this.s5Choices[q.id] = opt;
            this.renderStation5();
          });
          group.appendChild(btn);
        });
        box.appendChild(group);
        wrap.appendChild(box);
      });
      this.termBody.innerHTML = "";
      this.termBody.appendChild(wrap);
      this.termActions.innerHTML = "";
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "action-btn secondary";
      resetBtn.textContent = "\u21BA Reset Order";
      resetBtn.addEventListener("click", () => {
        this.emit("playClick");
        this.s5Sequence = [];
        this.renderStation5();
      });
      this.termActions.appendChild(resetBtn);
      this.addVerifyButton(() => {
        const unansweredQ = STATION_5_TRANSFER_QUESTIONS.some((q) => !this.s5Choices[q.id]);
        if (this.s5Sequence.length < 4 || unansweredQ) {
          this.showInlineInfo("Select all 4 power plant stages AND answer both Part B and Part C before routing power.");
          return;
        }
        const seqRight = STATION_5_CORRECT_ORDER.every((id, idx) => this.s5Sequence[idx] === id);
        const qRightCount = STATION_5_TRANSFER_QUESTIONS.filter((q) => this.s5Choices[q.id] === q.answer).length;
        const totalRight = (seqRight ? 1 : 0) + qRightCount;
        if (seqRight && qRightCount === STATION_5_TRANSFER_QUESTIONS.length) {
          this.completeStation(
            5,
            "POWER CHAIN ROUTED! Steam Turbine \u2192 Generator \u2192 Transformer \u2192 Facility Grid, plus Conduction (direct contact) and Radiation (waves through empty space)!"
          );
        } else {
          if (!seqRight) {
            this.s5Sequence = [];
            this.renderStation5();
          }
          this.handleWrongAttempt(
            5,
            `You got ${totalRight} of 3 sections right! Hint: ${!seqRight ? "Start the chain where pressurized steam first spins blades, and end at the lab grid. " : ""}Think about direct contact vs. waves traveling through empty space!`,
            `<strong>Energy Transfer Answer Guide:</strong><br>Part A Order: <strong>Steam Turbine \u2192 Generator \u2192 Transformer \u2192 Facility Grid</strong>.<br>Part B: <strong>Conduction (direct contact)</strong>.<br>Part C: <strong>Radiation</strong> (electromagnetic waves through empty space).`
          );
        }
      }, "Verify & Unlock Code");
    }
    renderStation6() {
      const wrap = document.createElement("div");
      const dir = document.createElement("div");
      dir.className = "direction-callout";
      dir.textContent = `DIRECTION: Complete all ${STATION_6_MINI_QUIZ.length} mini-quiz questions on thermal energy transfers (conduction, convection, radiation) and energy transformations, then click Activate Master Power Core!`;
      wrap.appendChild(dir);
      STATION_6_MINI_QUIZ.forEach((q, idx) => {
        const box = document.createElement("div");
        box.className = "blueprint-box";
        box.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Question ${idx + 1}: ${q.prompt}</div>`;
        const group = document.createElement("div");
        group.className = "choice-group";
        q.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn" + (this.s6Choices[q.id] === opt ? " selected" : "");
          btn.textContent = opt;
          btn.addEventListener("click", () => {
            this.emit("playClick");
            this.s6Choices[q.id] = opt;
            this.renderStation6();
          });
          group.appendChild(btn);
        });
        box.appendChild(group);
        wrap.appendChild(box);
      });
      this.termBody.innerHTML = "";
      this.termBody.appendChild(wrap);
      this.termActions.innerHTML = "";
      this.addVerifyButton(() => {
        const unanswered = STATION_6_MINI_QUIZ.some((q) => !this.s6Choices[q.id]);
        if (unanswered) {
          this.showInlineInfo(`Answer all ${STATION_6_MINI_QUIZ.length} mini-quiz questions first.`);
          return;
        }
        const wrongQs = STATION_6_MINI_QUIZ.filter((q) => this.s6Choices[q.id] !== q.answer);
        const correctCount = STATION_6_MINI_QUIZ.length - wrongQs.length;
        if (wrongQs.length === 0) {
          this.completeStation(
            6,
            "MASTER CORE IGNITED! You nailed conduction (direct contact), convection (circulating fluids), radiation (electromagnetic waves), and hydroelectric energy transformations!"
          );
        } else {
          const revealText = wrongQs.map((q) => q.explanation).join("<br>");
          this.handleWrongAttempt(
            6,
            `You got ${correctCount} of ${STATION_6_MINI_QUIZ.length} right! Hint: Conduction = direct touch, Convection = rising/sinking fluid currents, Radiation = waves across space. Check \u{1F4D6} Vocab if needed!`,
            `<strong>Thermal &amp; Transformation Answer Guide:</strong><br>${revealText}`
          );
        }
      }, "\u26A1 Activate Master Power Core");
    }
    addVerifyButton(onClick, label = "Verify & Unlock Code") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btn-verify";
      btn.className = "action-btn verify";
      btn.textContent = label;
      btn.disabled = this.lockoutRemaining > 0;
      btn.addEventListener("click", () => {
        if (this.lockoutRemaining > 0) return;
        this.emit("playClick");
        onClick();
      });
      this.termActions.appendChild(btn);
    }
    showInlineInfo(msg) {
      this.termFeedback.className = "feedback-box visible warn";
      this.termFeedback.innerHTML = `<strong>Incomplete Entry:</strong> ${msg}`;
      this.termFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    /**
     * Enforces at least 2 wrong attempts before revealing answers/explanations:
     * - Attempt 1: Encouraging nudge/hint WITHOUT giving away the correct answer.
     * - Attempt 2+: Reveals the full educational explanation/answer guide so students can learn and proceed.
     */
    handleWrongAttempt(stationId, firstAttemptHint, revealAnswerHtml) {
      const attempts = (this.stationWrongAttempts[stationId] ?? 0) + 1;
      this.stationWrongAttempts[stationId] = attempts;
      const lockoutSec = attempts === 1 ? 2.5 : 4;
      this.lockoutTotal = lockoutSec;
      this.lockoutRemaining = lockoutSec;
      const verifyBtn = document.getElementById("btn-verify");
      if (verifyBtn) verifyBtn.disabled = true;
      if (attempts < 2) {
        this.termFeedback.className = "feedback-box visible warn";
        this.termFeedback.innerHTML = `
        <div style="font-size:19px;"><strong>\u26A0 NOT QUITE! TRY AGAIN \u2014 1 ATTEMPT LEFT BEFORE ANSWER GUIDE (<span id="lockout-sec-label">${Math.ceil(lockoutSec)}s</span>)</strong></div>
        <div style="margin-top:6px;">${firstAttemptHint}</div>
        <div class="lockout-bar-track"><div id="lockout-bar-fill" class="lockout-bar-fill"></div></div>
      `;
      } else {
        this.termFeedback.className = "feedback-box visible error";
        this.termFeedback.innerHTML = `
        <div style="font-size:19px;"><strong>\u{1F52C} SYSTEM BACKUP GUIDE UNLOCKED (Attempt ${attempts} \u2022 <span id="lockout-sec-label">${Math.ceil(lockoutSec)}s</span>)</strong></div>
        <div style="margin-top:6px;">${revealAnswerHtml}</div>
        <div style="margin-top:8px;font-size:15px;color:#fde68a;">Select the verified answers above and click Verify to energize this station!</div>
        <div class="lockout-bar-track"><div id="lockout-bar-fill" class="lockout-bar-fill"></div></div>
      `;
      }
      this.termFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      this.emit("wrongAttempt", stationId);
    }
    launchConfettiBurst() {
      const colors = ["#34d399", "#22d3ee", "#fde047", "#fb7185", "#a78bfa", "#38bdf8", "#ffffff"];
      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.42;
      for (let i = 0; i < 42; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        const angle = Math.PI * 2 * i / 42 + (Math.random() - 0.5) * 0.35;
        const dist = 120 + Math.random() * 280;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist + 110;
        const rot = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 480);
        const dur = 0.9 + Math.random() * 0.7;
        const size = 7 + Math.random() * 8;
        piece.style.left = `${cx}px`;
        piece.style.top = `${cy}px`;
        piece.style.width = `${size}px`;
        piece.style.height = `${i % 3 === 0 ? size * 0.55 : size}px`;
        piece.style.borderRadius = i % 4 === 0 ? "50%" : "2px";
        piece.style.background = colors[i % colors.length];
        piece.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
        piece.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        piece.style.setProperty("--dy", `${dy.toFixed(1)}px`);
        piece.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
        piece.style.setProperty("--dur", `${dur.toFixed(2)}s`);
        this.confettiLayer.appendChild(piece);
        window.setTimeout(() => piece.remove(), dur * 1e3 + 80);
      }
    }
    completeStation(stationId, explanation) {
      const cfg = STATIONS.find((s) => s.id === stationId);
      const callout = CELEBRATION_CALLOUTS[(stationId - 1) % CELEBRATION_CALLOUTS.length];
      delete this.stationWrongAttempts[stationId];
      this.terminalCard?.classList.remove("celebrate-surge");
      void this.terminalCard?.offsetWidth;
      this.terminalCard?.classList.add("celebrate-surge");
      this.launchConfettiBurst();
      this.termFeedback.className = "feedback-box visible success";
      this.termFeedback.innerHTML = `
      <div class="celebration-banner">${callout}</div>
      <div style="font-size:20px;"><strong>\u2713 STATION ${stationId} VERIFIED \u2014 CODE UNLOCKED: [ ${cfg.codeChar} ]</strong></div>
      <div style="margin-top:6px;">${explanation}</div>
    `;
      this.termActions.innerHTML = "";
      const contBtn = document.createElement("button");
      contBtn.type = "button";
      contBtn.className = "action-btn verify";
      contBtn.textContent = stationId < STATIONS.length ? `Proceed to Station ${stationId + 1} \u2192` : "Activate Master Power Core \u26A1";
      contBtn.addEventListener("click", () => {
        this.emit("playClick");
        this.closeTerminal();
      });
      this.termActions.appendChild(contBtn);
      this.termFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      this.emit("stationSolved", stationId);
    }
    renderEndScreen(state) {
      const won = state.screen === "victory";
      this.endBadge.textContent = won ? "GRID RESTORED \u2022 VA SOL PS.5A\u2013C MASTERED" : "LOCKDOWN TIMER EXPIRED";
      this.endTitle.textContent = won ? "FACILITY POWER RESTORED!" : "POWER GRID OFFLINE";
      this.endDesc.textContent = won ? `Incredible scientific teamwork! Both researchers mastered kinetic & potential energy, calculations, transformations, conservation, and thermal transfers across all ${STATIONS.length} stations to bring the Energy Research Center back online.` : `Time ran out before all ${STATIONS.length} science stations were restored. Review your energy principles and try again!`;
      const secs = Math.max(0, Math.ceil(state.timeRemainingSec));
      const mm = String(Math.floor(secs / 60)).padStart(2, "0");
      const ss = String(secs % 60).padStart(2, "0");
      this.statTime.textContent = `${mm}:${ss}`;
      const acc = state.totalAttempts > 0 ? Math.round(state.correctAttempts / state.totalAttempts * 100) : 100;
      this.statAccuracy.textContent = `${acc}%`;
      this.statCode.textContent = STATIONS.map(
        (s) => state.solvedStations.includes(s.id) ? s.codeChar : "?"
      ).join("-");
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    } catch {
    }
    const audio = new AudioManager();
    const ui = new UIController();
    const labScene = new LabScene();
    labScene.bindServices(audio, ui);
    ui.on("startMission", () => labScene.startMission());
    ui.on("restartMission", () => labScene.startMission());
    ui.on("closeTerminal", () => labScene.onTerminalClosed());
    ui.on("stationSolved", (id) => labScene.onStationSolved(id));
    ui.on("wrongAttempt", () => labScene.onWrongAttempt());
    ui.on("playClick", () => audio.play("click"));
    ui.on("playMiniChime", () => audio.playMiniChime());
    ui.on("toggleMute", () => {
      const muted = audio.toggleMute();
      ui.setMutedLabel(muted);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#071220",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (g) => {
          enableTileSpriteHardwareRepeat(g);
          g.canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      },
      scene: [labScene]
    });
    void game;
  }
  void boot();
})();
/*! Bundled license information:

howler/dist/howler.js:
  (*!
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
  (*!
   *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
   *  
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUNYa242bC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvaG93bGVyL2Rpc3QvaG93bGVyLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9MYWJTY2VuZS50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3B1enpsZXMudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiLyohXG4gKiAgaG93bGVyLmpzIHYyLjIuNFxuICogIGhvd2xlcmpzLmNvbVxuICpcbiAqICAoYykgMjAxMy0yMDIwLCBKYW1lcyBTaW1wc29uIG9mIEdvbGRGaXJlIFN0dWRpb3NcbiAqICBnb2xkZmlyZXN0dWRpb3MuY29tXG4gKlxuICogIE1JVCBMaWNlbnNlXG4gKi9cblxuKGZ1bmN0aW9uKCkge1xuXG4gICd1c2Ugc3RyaWN0JztcblxuICAvKiogR2xvYmFsIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSB0aGUgZ2xvYmFsIGNvbnRyb2xsZXIuIEFsbCBjb250YWluZWQgbWV0aG9kcyBhbmQgcHJvcGVydGllcyBhcHBseVxuICAgKiB0byBhbGwgc291bmRzIHRoYXQgYXJlIGN1cnJlbnRseSBwbGF5aW5nIG9yIHdpbGwgYmUgaW4gdGhlIGZ1dHVyZS5cbiAgICovXG4gIHZhciBIb3dsZXJHbG9iYWwgPSBmdW5jdGlvbigpIHtcbiAgICB0aGlzLmluaXQoKTtcbiAgfTtcbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZSA9IHtcbiAgICAvKipcbiAgICAgKiBJbml0aWFsaXplIHRoZSBnbG9iYWwgSG93bGVyIG9iamVjdC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgaW5pdDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBDcmVhdGUgYSBnbG9iYWwgSUQgY291bnRlci5cbiAgICAgIHNlbGYuX2NvdW50ZXIgPSAxMDAwO1xuXG4gICAgICAvLyBQb29sIG9mIHVubG9ja2VkIEhUTUw1IEF1ZGlvIG9iamVjdHMuXG4gICAgICBzZWxmLl9odG1sNUF1ZGlvUG9vbCA9IFtdO1xuICAgICAgc2VsZi5odG1sNVBvb2xTaXplID0gMTA7XG5cbiAgICAgIC8vIEludGVybmFsIHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9jb2RlY3MgPSB7fTtcbiAgICAgIHNlbGYuX2hvd2xzID0gW107XG4gICAgICBzZWxmLl9tdXRlZCA9IGZhbHNlO1xuICAgICAgc2VsZi5fdm9sdW1lID0gMTtcbiAgICAgIHNlbGYuX2NhblBsYXlFdmVudCA9ICdjYW5wbGF5dGhyb3VnaCc7XG4gICAgICBzZWxmLl9uYXZpZ2F0b3IgPSAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93Lm5hdmlnYXRvcikgPyB3aW5kb3cubmF2aWdhdG9yIDogbnVsbDtcblxuICAgICAgLy8gUHVibGljIHByb3BlcnRpZXMuXG4gICAgICBzZWxmLm1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgc2VsZi5ub0F1ZGlvID0gZmFsc2U7XG4gICAgICBzZWxmLnVzaW5nV2ViQXVkaW8gPSB0cnVlO1xuICAgICAgc2VsZi5hdXRvU3VzcGVuZCA9IHRydWU7XG4gICAgICBzZWxmLmN0eCA9IG51bGw7XG5cbiAgICAgIC8vIFNldCB0byBmYWxzZSB0byBkaXNhYmxlIHRoZSBhdXRvIGF1ZGlvIHVubG9ja2VyLlxuICAgICAgc2VsZi5hdXRvVW5sb2NrID0gdHJ1ZTtcblxuICAgICAgLy8gU2V0dXAgdGhlIHZhcmlvdXMgc3RhdGUgdmFsdWVzIGZvciBnbG9iYWwgdHJhY2tpbmcuXG4gICAgICBzZWxmLl9zZXR1cCgpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgZ2xvYmFsIHZvbHVtZSBmb3IgYWxsIHNvdW5kcy5cbiAgICAgKiBAcGFyYW0gIHtGbG9hdH0gdm9sIFZvbHVtZSBmcm9tIDAuMCB0byAxLjAuXG4gICAgICogQHJldHVybiB7SG93bGVyL0Zsb2F0fSAgICAgUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqL1xuICAgIHZvbHVtZTogZnVuY3Rpb24odm9sKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuICAgICAgdm9sID0gcGFyc2VGbG9hdCh2b2wpO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghc2VsZi5jdHgpIHtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiB2b2wgIT09ICd1bmRlZmluZWQnICYmIHZvbCA+PSAwICYmIHZvbCA8PSAxKSB7XG4gICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcblxuICAgICAgICAvLyBEb24ndCB1cGRhdGUgYW55IG9mIHRoZSBub2RlcyBpZiB3ZSBhcmUgbXV0ZWQuXG4gICAgICAgIGlmIChzZWxmLl9tdXRlZCkge1xuICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV2hlbiB1c2luZyBXZWIgQXVkaW8sIHdlIGp1c3QgbmVlZCB0byBhZGp1c3QgdGhlIG1hc3RlciBnYWluLlxuICAgICAgICBpZiAoc2VsZi51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICAgICAgc2VsZi5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbmQgY2hhbmdlIHZvbHVtZSBmb3IgYWxsIEhUTUw1IGF1ZGlvIG5vZGVzLlxuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgLy8gR2V0IGFsbCBvZiB0aGUgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGNoYW5nZSB0aGUgdm9sdW1lcy5cbiAgICAgICAgICAgIGZvciAodmFyIGo9MDsgajxpZHMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5faG93bHNbaV0uX3NvdW5kQnlJZChpZHNbal0pO1xuXG4gICAgICAgICAgICAgIGlmIChzb3VuZCAmJiBzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnZvbHVtZSA9IHNvdW5kLl92b2x1bWUgKiB2b2w7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGYuX3ZvbHVtZTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSGFuZGxlIG11dGluZyBhbmQgdW5tdXRpbmcgZ2xvYmFsbHkuXG4gICAgICogQHBhcmFtICB7Qm9vbGVhbn0gbXV0ZWQgSXMgbXV0ZWQgb3Igbm90LlxuICAgICAqL1xuICAgIG11dGU6IGZ1bmN0aW9uKG11dGVkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghc2VsZi5jdHgpIHtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgc2VsZi5fbXV0ZWQgPSBtdXRlZDtcblxuICAgICAgLy8gV2l0aCBXZWIgQXVkaW8sIHdlIGp1c3QgbmVlZCB0byBtdXRlIHRoZSBtYXN0ZXIgZ2Fpbi5cbiAgICAgIGlmIChzZWxmLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgc2VsZi5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUobXV0ZWQgPyAwIDogc2VsZi5fdm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIH1cblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFuZCBtdXRlIGFsbCBIVE1MNSBBdWRpbyBub2Rlcy5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgIC8vIEdldCBhbGwgb2YgdGhlIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2hvd2xzW2ldLl9nZXRTb3VuZElkcygpO1xuXG4gICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIG1hcmsgdGhlIGF1ZGlvIG5vZGUgYXMgbXV0ZWQuXG4gICAgICAgICAgZm9yICh2YXIgaj0wOyBqPGlkcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5faG93bHNbaV0uX3NvdW5kQnlJZChpZHNbal0pO1xuXG4gICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUubXV0ZWQgPSAobXV0ZWQpID8gdHJ1ZSA6IHNvdW5kLl9tdXRlZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEhhbmRsZSBzdG9wcGluZyBhbGwgc291bmRzIGdsb2JhbGx5LlxuICAgICAqL1xuICAgIHN0b3A6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBIb3dscyBhbmQgc3RvcCB0aGVtLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHNlbGYuX2hvd2xzW2ldLnN0b3AoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFVubG9hZCBhbmQgZGVzdHJveSBhbGwgY3VycmVudGx5IGxvYWRlZCBIb3dsIG9iamVjdHMuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIHVubG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICBmb3IgKHZhciBpPXNlbGYuX2hvd2xzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgc2VsZi5faG93bHNbaV0udW5sb2FkKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENyZWF0ZSBhIG5ldyBBdWRpb0NvbnRleHQgdG8gbWFrZSBzdXJlIGl0IGlzIGZ1bGx5IHJlc2V0LlxuICAgICAgaWYgKHNlbGYudXNpbmdXZWJBdWRpbyAmJiBzZWxmLmN0eCAmJiB0eXBlb2Ygc2VsZi5jdHguY2xvc2UgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNlbGYuY3R4LmNsb3NlKCk7XG4gICAgICAgIHNlbGYuY3R4ID0gbnVsbDtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENoZWNrIGZvciBjb2RlYyBzdXBwb3J0IG9mIHNwZWNpZmljIGV4dGVuc2lvbi5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9IGV4dCBBdWRpbyBmaWxlIGV4dGVudGlvbi5cbiAgICAgKiBAcmV0dXJuIHtCb29sZWFufVxuICAgICAqL1xuICAgIGNvZGVjczogZnVuY3Rpb24oZXh0KSB7XG4gICAgICByZXR1cm4gKHRoaXMgfHwgSG93bGVyKS5fY29kZWNzW2V4dC5yZXBsYWNlKC9eeC0vLCAnJyldO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTZXR1cCB2YXJpb3VzIHN0YXRlIHZhbHVlcyBmb3IgZ2xvYmFsIHRyYWNraW5nLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfc2V0dXA6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gS2VlcHMgdHJhY2sgb2YgdGhlIHN1c3BlbmQvcmVzdW1lIHN0YXRlIG9mIHRoZSBBdWRpb0NvbnRleHQuXG4gICAgICBzZWxmLnN0YXRlID0gc2VsZi5jdHggPyBzZWxmLmN0eC5zdGF0ZSB8fCAnc3VzcGVuZGVkJyA6ICdzdXNwZW5kZWQnO1xuXG4gICAgICAvLyBBdXRvbWF0aWNhbGx5IGJlZ2luIHRoZSAzMC1zZWNvbmQgc3VzcGVuZCBwcm9jZXNzXG4gICAgICBzZWxmLl9hdXRvU3VzcGVuZCgpO1xuXG4gICAgICAvLyBDaGVjayBpZiBhdWRpbyBpcyBhdmFpbGFibGUuXG4gICAgICBpZiAoIXNlbGYudXNpbmdXZWJBdWRpbykge1xuICAgICAgICAvLyBObyBhdWRpbyBpcyBhdmFpbGFibGUgb24gdGhpcyBzeXN0ZW0gaWYgbm9BdWRpbyBpcyBzZXQgdG8gdHJ1ZS5cbiAgICAgICAgaWYgKHR5cGVvZiBBdWRpbyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIHRlc3QgPSBuZXcgQXVkaW8oKTtcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlIGNhbnBsYXl0aHJvdWdoIGV2ZW50IGlzIGF2YWlsYWJsZS5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgdGVzdC5vbmNhbnBsYXl0aHJvdWdoID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzZWxmLl9jYW5QbGF5RXZlbnQgPSAnY2FucGxheSc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaChlKSB7XG4gICAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFRlc3QgdG8gbWFrZSBzdXJlIGF1ZGlvIGlzbid0IGRpc2FibGVkIGluIEludGVybmV0IEV4cGxvcmVyLlxuICAgICAgdHJ5IHtcbiAgICAgICAgdmFyIHRlc3QgPSBuZXcgQXVkaW8oKTtcbiAgICAgICAgaWYgKHRlc3QubXV0ZWQpIHtcbiAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7fVxuXG4gICAgICAvLyBDaGVjayBmb3Igc3VwcG9ydGVkIGNvZGVjcy5cbiAgICAgIGlmICghc2VsZi5ub0F1ZGlvKSB7XG4gICAgICAgIHNlbGYuX3NldHVwQ29kZWNzKCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDaGVjayBmb3IgYnJvd3NlciBzdXBwb3J0IGZvciB2YXJpb3VzIGNvZGVjcyBhbmQgY2FjaGUgdGhlIHJlc3VsdHMuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9zZXR1cENvZGVjczogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuICAgICAgdmFyIGF1ZGlvVGVzdCA9IG51bGw7XG5cbiAgICAgIC8vIE11c3Qgd3JhcCBpbiBhIHRyeS9jYXRjaCBiZWNhdXNlIElFMTEgaW4gc2VydmVyIG1vZGUgdGhyb3dzIGFuIGVycm9yLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYXVkaW9UZXN0ID0gKHR5cGVvZiBBdWRpbyAhPT0gJ3VuZGVmaW5lZCcpID8gbmV3IEF1ZGlvKCkgOiBudWxsO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICBpZiAoIWF1ZGlvVGVzdCB8fCB0eXBlb2YgYXVkaW9UZXN0LmNhblBsYXlUeXBlICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICB2YXIgbXBlZ1Rlc3QgPSBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wZWc7JykucmVwbGFjZSgvXm5vJC8sICcnKTtcblxuICAgICAgLy8gT3BlcmEgdmVyc2lvbiA8MzMgaGFzIG1peGVkIE1QMyBzdXBwb3J0LCBzbyB3ZSBuZWVkIHRvIGNoZWNrIGZvciBhbmQgYmxvY2sgaXQuXG4gICAgICB2YXIgdWEgPSBzZWxmLl9uYXZpZ2F0b3IgPyBzZWxmLl9uYXZpZ2F0b3IudXNlckFnZW50IDogJyc7XG4gICAgICB2YXIgY2hlY2tPcGVyYSA9IHVhLm1hdGNoKC9PUFJcXC8oXFxkKykvZyk7XG4gICAgICB2YXIgaXNPbGRPcGVyYSA9IChjaGVja09wZXJhICYmIHBhcnNlSW50KGNoZWNrT3BlcmFbMF0uc3BsaXQoJy8nKVsxXSwgMTApIDwgMzMpO1xuICAgICAgdmFyIGNoZWNrU2FmYXJpID0gdWEuaW5kZXhPZignU2FmYXJpJykgIT09IC0xICYmIHVhLmluZGV4T2YoJ0Nocm9tZScpID09PSAtMTtcbiAgICAgIHZhciBzYWZhcmlWZXJzaW9uID0gdWEubWF0Y2goL1ZlcnNpb25cXC8oLio/KSAvKTtcbiAgICAgIHZhciBpc09sZFNhZmFyaSA9IChjaGVja1NhZmFyaSAmJiBzYWZhcmlWZXJzaW9uICYmIHBhcnNlSW50KHNhZmFyaVZlcnNpb25bMV0sIDEwKSA8IDE1KTtcblxuICAgICAgc2VsZi5fY29kZWNzID0ge1xuICAgICAgICBtcDM6ICEhKCFpc09sZE9wZXJhICYmIChtcGVnVGVzdCB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wMzsnKS5yZXBsYWNlKC9ebm8kLywgJycpKSksXG4gICAgICAgIG1wZWc6ICEhbXBlZ1Rlc3QsXG4gICAgICAgIG9wdXM6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cIm9wdXNcIicpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG9nZzogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL29nZzsgY29kZWNzPVwidm9yYmlzXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBvZ2E6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgd2F2OiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dhdjsgY29kZWNzPVwiMVwiJykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby93YXYnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgYWFjOiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIGNhZjogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtY2FmOycpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG00YTogISEoYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby94LW00YTsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL200YTsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2FhYzsnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgbTRiOiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtbTRiOycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbTRiOycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBtcDQ6ICEhKGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8veC1tcDQ7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9tcDQ7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9hYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIHdlYmE6ICEhKCFpc09sZFNhZmFyaSAmJiBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dlYm07IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSksXG4gICAgICAgIHdlYm06ICEhKCFpc09sZFNhZmFyaSAmJiBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dlYm07IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSksXG4gICAgICAgIGRvbGJ5OiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbXA0OyBjb2RlY3M9XCJlYy0zXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBmbGFjOiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtZmxhYzsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2ZsYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJylcbiAgICAgIH07XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTb21lIGJyb3dzZXJzL2RldmljZXMgd2lsbCBvbmx5IGFsbG93IGF1ZGlvIHRvIGJlIHBsYXllZCBhZnRlciBhIHVzZXIgaW50ZXJhY3Rpb24uXG4gICAgICogQXR0ZW1wdCB0byBhdXRvbWF0aWNhbGx5IHVubG9jayBhdWRpbyBvbiB0aGUgZmlyc3QgdXNlciBpbnRlcmFjdGlvbi5cbiAgICAgKiBDb25jZXB0IGZyb206IGh0dHA6Ly9wYXVsYmFrYXVzLmNvbS90dXRvcmlhbHMvaHRtbDUvd2ViLWF1ZGlvLW9uLWlvcy9cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3VubG9ja0F1ZGlvOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcyB8fCBIb3dsZXI7XG5cbiAgICAgIC8vIE9ubHkgcnVuIHRoaXMgaWYgV2ViIEF1ZGlvIGlzIHN1cHBvcnRlZCBhbmQgaXQgaGFzbid0IGFscmVhZHkgYmVlbiB1bmxvY2tlZC5cbiAgICAgIGlmIChzZWxmLl9hdWRpb1VubG9ja2VkIHx8ICFzZWxmLmN0eCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHNlbGYuX2F1ZGlvVW5sb2NrZWQgPSBmYWxzZTtcbiAgICAgIHNlbGYuYXV0b1VubG9jayA9IGZhbHNlO1xuXG4gICAgICAvLyBTb21lIG1vYmlsZSBkZXZpY2VzL3BsYXRmb3JtcyBoYXZlIGRpc3RvcnRpb24gaXNzdWVzIHdoZW4gb3BlbmluZy9jbG9zaW5nIHRhYnMgYW5kL29yIHdlYiB2aWV3cy5cbiAgICAgIC8vIEJ1Z3MgaW4gdGhlIGJyb3dzZXIgKGVzcGVjaWFsbHkgTW9iaWxlIFNhZmFyaSkgY2FuIGNhdXNlIHRoZSBzYW1wbGVSYXRlIHRvIGNoYW5nZSBmcm9tIDQ0MTAwIHRvIDQ4MDAwLlxuICAgICAgLy8gQnkgY2FsbGluZyBIb3dsZXIudW5sb2FkKCksIHdlIGNyZWF0ZSBhIG5ldyBBdWRpb0NvbnRleHQgd2l0aCB0aGUgY29ycmVjdCBzYW1wbGVSYXRlLlxuICAgICAgaWYgKCFzZWxmLl9tb2JpbGVVbmxvYWRlZCAmJiBzZWxmLmN0eC5zYW1wbGVSYXRlICE9PSA0NDEwMCkge1xuICAgICAgICBzZWxmLl9tb2JpbGVVbmxvYWRlZCA9IHRydWU7XG4gICAgICAgIHNlbGYudW5sb2FkKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNjcmF0Y2ggYnVmZmVyIGZvciBlbmFibGluZyBpT1MgdG8gZGlzcG9zZSBvZiB3ZWIgYXVkaW8gYnVmZmVycyBjb3JyZWN0bHksIGFzIHBlcjpcbiAgICAgIC8vIGh0dHA6Ly9zdGFja292ZXJmbG93LmNvbS9xdWVzdGlvbnMvMjQxMTk2ODRcbiAgICAgIHNlbGYuX3NjcmF0Y2hCdWZmZXIgPSBzZWxmLmN0eC5jcmVhdGVCdWZmZXIoMSwgMSwgMjIwNTApO1xuXG4gICAgICAvLyBDYWxsIHRoaXMgbWV0aG9kIG9uIHRvdWNoIHN0YXJ0IHRvIGNyZWF0ZSBhbmQgcGxheSBhIGJ1ZmZlcixcbiAgICAgIC8vIHRoZW4gY2hlY2sgaWYgdGhlIGF1ZGlvIGFjdHVhbGx5IHBsYXllZCB0byBkZXRlcm1pbmUgaWZcbiAgICAgIC8vIGF1ZGlvIGhhcyBub3cgYmVlbiB1bmxvY2tlZCBvbiBpT1MsIEFuZHJvaWQsIGV0Yy5cbiAgICAgIHZhciB1bmxvY2sgPSBmdW5jdGlvbihlKSB7XG4gICAgICAgIC8vIENyZWF0ZSBhIHBvb2wgb2YgdW5sb2NrZWQgSFRNTDUgQXVkaW8gb2JqZWN0cyB0aGF0IGNhblxuICAgICAgICAvLyBiZSB1c2VkIGZvciBwbGF5aW5nIHNvdW5kcyB3aXRob3V0IHVzZXIgaW50ZXJhY3Rpb24uIEhUTUw1XG4gICAgICAgIC8vIEF1ZGlvIG9iamVjdHMgbXVzdCBiZSBpbmRpdmlkdWFsbHkgdW5sb2NrZWQsIGFzIG9wcG9zZWRcbiAgICAgICAgLy8gdG8gdGhlIFdlYkF1ZGlvIEFQSSB3aGljaCBvbmx5IG5lZWRzIGEgc2luZ2xlIGFjdGl2YXRpb24uXG4gICAgICAgIC8vIFRoaXMgbXVzdCBvY2N1ciBiZWZvcmUgV2ViQXVkaW8gc2V0dXAgb3IgdGhlIHNvdXJjZS5vbmVuZGVkXG4gICAgICAgIC8vIGV2ZW50IHdpbGwgbm90IGZpcmUuXG4gICAgICAgIHdoaWxlIChzZWxmLl9odG1sNUF1ZGlvUG9vbC5sZW5ndGggPCBzZWxmLmh0bWw1UG9vbFNpemUpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIGF1ZGlvTm9kZSA9IG5ldyBBdWRpbygpO1xuXG4gICAgICAgICAgICAvLyBNYXJrIHRoaXMgQXVkaW8gb2JqZWN0IGFzIHVubG9ja2VkIHRvIGVuc3VyZSBpdCBjYW4gZ2V0IHJldHVybmVkXG4gICAgICAgICAgICAvLyB0byB0aGUgdW5sb2NrZWQgcG9vbCB3aGVuIHJlbGVhc2VkLlxuICAgICAgICAgICAgYXVkaW9Ob2RlLl91bmxvY2tlZCA9IHRydWU7XG5cbiAgICAgICAgICAgIC8vIEFkZCB0aGUgYXVkaW8gbm9kZSB0byB0aGUgcG9vbC5cbiAgICAgICAgICAgIHNlbGYuX3JlbGVhc2VIdG1sNUF1ZGlvKGF1ZGlvTm9kZSk7XG4gICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgc2VsZi5ub0F1ZGlvID0gdHJ1ZTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbnkgYXNzaWduZWQgYXVkaW8gbm9kZXMgYW5kIHVubG9jayB0aGVtLlxuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgLy8gR2V0IGFsbCBvZiB0aGUgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIHVubG9jayB0aGUgYXVkaW8gbm9kZXMuXG4gICAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8aWRzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX2hvd2xzW2ldLl9zb3VuZEJ5SWQoaWRzW2pdKTtcblxuICAgICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUgJiYgIXNvdW5kLl9ub2RlLl91bmxvY2tlZCkge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLl91bmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUubG9hZCgpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gRml4IEFuZHJvaWQgY2FuIG5vdCBwbGF5IGluIHN1c3BlbmQgc3RhdGUuXG4gICAgICAgIHNlbGYuX2F1dG9SZXN1bWUoKTtcblxuICAgICAgICAvLyBDcmVhdGUgYW4gZW1wdHkgYnVmZmVyLlxuICAgICAgICB2YXIgc291cmNlID0gc2VsZi5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBzZWxmLl9zY3JhdGNoQnVmZmVyO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChzZWxmLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgICAgLy8gUGxheSB0aGUgZW1wdHkgYnVmZmVyLlxuICAgICAgICBpZiAodHlwZW9mIHNvdXJjZS5zdGFydCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICBzb3VyY2Uubm90ZU9uKDApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNvdXJjZS5zdGFydCgwKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENhbGxpbmcgcmVzdW1lKCkgb24gYSBzdGFjayBpbml0aWF0ZWQgYnkgdXNlciBnZXN0dXJlIGlzIHdoYXQgYWN0dWFsbHkgdW5sb2NrcyB0aGUgYXVkaW8gb24gQW5kcm9pZCBDaHJvbWUgPj0gNTUuXG4gICAgICAgIGlmICh0eXBlb2Ygc2VsZi5jdHgucmVzdW1lID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgc2VsZi5jdHgucmVzdW1lKCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXR1cCBhIHRpbWVvdXQgdG8gY2hlY2sgdGhhdCB3ZSBhcmUgdW5sb2NrZWQgb24gdGhlIG5leHQgZXZlbnQgbG9vcC5cbiAgICAgICAgc291cmNlLm9uZW5kZWQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICBzb3VyY2UuZGlzY29ubmVjdCgwKTtcblxuICAgICAgICAgIC8vIFVwZGF0ZSB0aGUgdW5sb2NrZWQgc3RhdGUgYW5kIHByZXZlbnQgdGhpcyBjaGVjayBmcm9tIGhhcHBlbmluZyBhZ2Fpbi5cbiAgICAgICAgICBzZWxmLl9hdWRpb1VubG9ja2VkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFJlbW92ZSB0aGUgdG91Y2ggc3RhcnQgbGlzdGVuZXIuXG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hlbmQnLCB1bmxvY2ssIHRydWUpO1xuICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdW5sb2NrLCB0cnVlKTtcbiAgICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrLCB0cnVlKTtcblxuICAgICAgICAgIC8vIExldCBhbGwgc291bmRzIGtub3cgdGhhdCBhdWRpbyBoYXMgYmVlbiB1bmxvY2tlZC5cbiAgICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHNlbGYuX2hvd2xzW2ldLl9lbWl0KCd1bmxvY2snKTtcbiAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICB9O1xuXG4gICAgICAvLyBTZXR1cCBhIHRvdWNoIHN0YXJ0IGxpc3RlbmVyIHRvIGF0dGVtcHQgYW4gdW5sb2NrIGluLlxuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaGVuZCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrLCB0cnVlKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldCBhbiB1bmxvY2tlZCBIVE1MNSBBdWRpbyBvYmplY3QgZnJvbSB0aGUgcG9vbC4gSWYgbm9uZSBhcmUgbGVmdCxcbiAgICAgKiByZXR1cm4gYSBuZXcgQXVkaW8gb2JqZWN0IGFuZCB0aHJvdyBhIHdhcm5pbmcuXG4gICAgICogQHJldHVybiB7QXVkaW99IEhUTUw1IEF1ZGlvIG9iamVjdC5cbiAgICAgKi9cbiAgICBfb2J0YWluSHRtbDVBdWRpbzogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBSZXR1cm4gdGhlIG5leHQgb2JqZWN0IGZyb20gdGhlIHBvb2wgaWYgb25lIGV4aXN0cy5cbiAgICAgIGlmIChzZWxmLl9odG1sNUF1ZGlvUG9vbC5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX2h0bWw1QXVkaW9Qb29sLnBvcCgpO1xuICAgICAgfVxuXG4gICAgICAvLy5DaGVjayBpZiB0aGUgYXVkaW8gaXMgbG9ja2VkIGFuZCB0aHJvdyBhIHdhcm5pbmcuXG4gICAgICB2YXIgdGVzdFBsYXkgPSBuZXcgQXVkaW8oKS5wbGF5KCk7XG4gICAgICBpZiAodGVzdFBsYXkgJiYgdHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmICh0ZXN0UGxheSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHRlc3RQbGF5LnRoZW4gPT09ICdmdW5jdGlvbicpKSB7XG4gICAgICAgIHRlc3RQbGF5LmNhdGNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgIGNvbnNvbGUud2FybignSFRNTDUgQXVkaW8gcG9vbCBleGhhdXN0ZWQsIHJldHVybmluZyBwb3RlbnRpYWxseSBsb2NrZWQgYXVkaW8gb2JqZWN0LicpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIG5ldyBBdWRpbygpO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gYW4gYWN0aXZhdGVkIEhUTUw1IEF1ZGlvIG9iamVjdCB0byB0aGUgcG9vbC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3JlbGVhc2VIdG1sNUF1ZGlvOiBmdW5jdGlvbihhdWRpbykge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gRG9uJ3QgYWRkIGF1ZGlvIHRvIHRoZSBwb29sIGlmIHdlIGRvbid0IGtub3cgaWYgaXQgaGFzIGJlZW4gdW5sb2NrZWQuXG4gICAgICBpZiAoYXVkaW8uX3VubG9ja2VkKSB7XG4gICAgICAgIHNlbGYuX2h0bWw1QXVkaW9Qb29sLnB1c2goYXVkaW8pO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQXV0b21hdGljYWxseSBzdXNwZW5kIHRoZSBXZWIgQXVkaW8gQXVkaW9Db250ZXh0IGFmdGVyIG5vIHNvdW5kIGhhcyBwbGF5ZWQgZm9yIDMwIHNlY29uZHMuXG4gICAgICogVGhpcyBzYXZlcyBwcm9jZXNzaW5nL2VuZXJneSBhbmQgZml4ZXMgdmFyaW91cyBicm93c2VyLXNwZWNpZmljIGJ1Z3Mgd2l0aCBhdWRpbyBnZXR0aW5nIHN0dWNrLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfYXV0b1N1c3BlbmQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICBpZiAoIXNlbGYuYXV0b1N1c3BlbmQgfHwgIXNlbGYuY3R4IHx8IHR5cGVvZiBzZWxmLmN0eC5zdXNwZW5kID09PSAndW5kZWZpbmVkJyB8fCAhSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBpZiBhbnkgc291bmRzIGFyZSBwbGF5aW5nLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9ob3dsc1tpXS5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8c2VsZi5faG93bHNbaV0uX3NvdW5kcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgaWYgKCFzZWxmLl9ob3dsc1tpXS5fc291bmRzW2pdLl9wYXVzZWQpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChzZWxmLl9zdXNwZW5kVGltZXIpIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHNlbGYuX3N1c3BlbmRUaW1lcik7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIHNvdW5kIGhhcyBwbGF5ZWQgYWZ0ZXIgMzAgc2Vjb25kcywgc3VzcGVuZCB0aGUgY29udGV4dC5cbiAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgIGlmICghc2VsZi5hdXRvU3VzcGVuZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICAgIHNlbGYuc3RhdGUgPSAnc3VzcGVuZGluZyc7XG5cbiAgICAgICAgLy8gSGFuZGxlIHVwZGF0aW5nIHRoZSBzdGF0ZSBvZiB0aGUgYXVkaW8gY29udGV4dCBhZnRlciBzdXNwZW5kaW5nLlxuICAgICAgICB2YXIgaGFuZGxlU3VzcGVuc2lvbiA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuc3RhdGUgPSAnc3VzcGVuZGVkJztcblxuICAgICAgICAgIGlmIChzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQpIHtcbiAgICAgICAgICAgIGRlbGV0ZSBzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQ7XG4gICAgICAgICAgICBzZWxmLl9hdXRvUmVzdW1lKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIC8vIEVpdGhlciB0aGUgc3RhdGUgZ2V0cyBzdXNwZW5kZWQgb3IgaXQgaXMgaW50ZXJydXB0ZWQuXG4gICAgICAgIC8vIEVpdGhlciB3YXksIHdlIG5lZWQgdG8gdXBkYXRlIHRoZSBzdGF0ZSB0byBzdXNwZW5kZWQuXG4gICAgICAgIHNlbGYuY3R4LnN1c3BlbmQoKS50aGVuKGhhbmRsZVN1c3BlbnNpb24sIGhhbmRsZVN1c3BlbnNpb24pO1xuICAgICAgfSwgMzAwMDApO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQXV0b21hdGljYWxseSByZXN1bWUgdGhlIFdlYiBBdWRpbyBBdWRpb0NvbnRleHQgd2hlbiBhIG5ldyBzb3VuZCBpcyBwbGF5ZWQuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9hdXRvUmVzdW1lOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKCFzZWxmLmN0eCB8fCB0eXBlb2Ygc2VsZi5jdHgucmVzdW1lID09PSAndW5kZWZpbmVkJyB8fCAhSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIHNlbGYuY3R4LnN0YXRlICE9PSAnaW50ZXJydXB0ZWQnICYmIHNlbGYuX3N1c3BlbmRUaW1lcikge1xuICAgICAgICBjbGVhclRpbWVvdXQoc2VsZi5fc3VzcGVuZFRpbWVyKTtcbiAgICAgICAgc2VsZi5fc3VzcGVuZFRpbWVyID0gbnVsbDtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgc2VsZi5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIHNlbGYuY3R4LnN0YXRlID09PSAnaW50ZXJydXB0ZWQnKSB7XG4gICAgICAgIHNlbGYuY3R4LnJlc3VtZSgpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5zdGF0ZSA9ICdydW5uaW5nJztcblxuICAgICAgICAgIC8vIEVtaXQgdG8gYWxsIEhvd2xzIHRoYXQgdGhlIGF1ZGlvIGhhcyByZXN1bWVkLlxuICAgICAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgc2VsZi5faG93bHNbaV0uX2VtaXQoJ3Jlc3VtZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKHNlbGYuX3N1c3BlbmRUaW1lcikge1xuICAgICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9zdXNwZW5kVGltZXIpO1xuICAgICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3N1c3BlbmRpbmcnKSB7XG4gICAgICAgIHNlbGYuX3Jlc3VtZUFmdGVyU3VzcGVuZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cbiAgfTtcblxuICAvLyBTZXR1cCB0aGUgZ2xvYmFsIGF1ZGlvIGNvbnRyb2xsZXIuXG4gIHZhciBIb3dsZXIgPSBuZXcgSG93bGVyR2xvYmFsKCk7XG5cbiAgLyoqIEdyb3VwIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSBhbiBhdWRpbyBncm91cCBjb250cm9sbGVyLlxuICAgKiBAcGFyYW0ge09iamVjdH0gbyBQYXNzZWQgaW4gcHJvcGVydGllcyBmb3IgdGhpcyBncm91cC5cbiAgICovXG4gIHZhciBIb3dsID0gZnVuY3Rpb24obykge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFRocm93IGFuIGVycm9yIGlmIG5vIHNvdXJjZSBpcyBwcm92aWRlZC5cbiAgICBpZiAoIW8uc3JjIHx8IG8uc3JjLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc29sZS5lcnJvcignQW4gYXJyYXkgb2Ygc291cmNlIGZpbGVzIG11c3QgYmUgcGFzc2VkIHdpdGggYW55IG5ldyBIb3dsLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHNlbGYuaW5pdChvKTtcbiAgfTtcbiAgSG93bC5wcm90b3R5cGUgPSB7XG4gICAgLyoqXG4gICAgICogSW5pdGlhbGl6ZSBhIG5ldyBIb3dsIGdyb3VwIG9iamVjdC5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG8gUGFzc2VkIGluIHByb3BlcnRpZXMgZm9yIHRoaXMgZ3JvdXAuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBpbml0OiBmdW5jdGlvbihvKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHdlIGRvbid0IGhhdmUgYW4gQXVkaW9Db250ZXh0IGNyZWF0ZWQgeWV0LCBydW4gdGhlIHNldHVwLlxuICAgICAgaWYgKCFIb3dsZXIuY3R4KSB7XG4gICAgICAgIHNldHVwQXVkaW9Db250ZXh0KCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9hdXRvcGxheSA9IG8uYXV0b3BsYXkgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9mb3JtYXQgPSAodHlwZW9mIG8uZm9ybWF0ICE9PSAnc3RyaW5nJykgPyBvLmZvcm1hdCA6IFtvLmZvcm1hdF07XG4gICAgICBzZWxmLl9odG1sNSA9IG8uaHRtbDUgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9tdXRlZCA9IG8ubXV0ZSB8fCBmYWxzZTtcbiAgICAgIHNlbGYuX2xvb3AgPSBvLmxvb3AgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9wb29sID0gby5wb29sIHx8IDU7XG4gICAgICBzZWxmLl9wcmVsb2FkID0gKHR5cGVvZiBvLnByZWxvYWQgPT09ICdib29sZWFuJyB8fCBvLnByZWxvYWQgPT09ICdtZXRhZGF0YScpID8gby5wcmVsb2FkIDogdHJ1ZTtcbiAgICAgIHNlbGYuX3JhdGUgPSBvLnJhdGUgfHwgMTtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9IG8uc3ByaXRlIHx8IHt9O1xuICAgICAgc2VsZi5fc3JjID0gKHR5cGVvZiBvLnNyYyAhPT0gJ3N0cmluZycpID8gby5zcmMgOiBbby5zcmNdO1xuICAgICAgc2VsZi5fdm9sdW1lID0gby52b2x1bWUgIT09IHVuZGVmaW5lZCA/IG8udm9sdW1lIDogMTtcbiAgICAgIHNlbGYuX3hociA9IHtcbiAgICAgICAgbWV0aG9kOiBvLnhociAmJiBvLnhoci5tZXRob2QgPyBvLnhoci5tZXRob2QgOiAnR0VUJyxcbiAgICAgICAgaGVhZGVyczogby54aHIgJiYgby54aHIuaGVhZGVycyA/IG8ueGhyLmhlYWRlcnMgOiBudWxsLFxuICAgICAgICB3aXRoQ3JlZGVudGlhbHM6IG8ueGhyICYmIG8ueGhyLndpdGhDcmVkZW50aWFscyA/IG8ueGhyLndpdGhDcmVkZW50aWFscyA6IGZhbHNlLFxuICAgICAgfTtcblxuICAgICAgLy8gU2V0dXAgYWxsIG90aGVyIGRlZmF1bHQgcHJvcGVydGllcy5cbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gMDtcbiAgICAgIHNlbGYuX3N0YXRlID0gJ3VubG9hZGVkJztcbiAgICAgIHNlbGYuX3NvdW5kcyA9IFtdO1xuICAgICAgc2VsZi5fZW5kVGltZXJzID0ge307XG4gICAgICBzZWxmLl9xdWV1ZSA9IFtdO1xuICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcblxuICAgICAgLy8gU2V0dXAgZXZlbnQgbGlzdGVuZXJzLlxuICAgICAgc2VsZi5fb25lbmQgPSBvLm9uZW5kID8gW3tmbjogby5vbmVuZH1dIDogW107XG4gICAgICBzZWxmLl9vbmZhZGUgPSBvLm9uZmFkZSA/IFt7Zm46IG8ub25mYWRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubG9hZCA9IG8ub25sb2FkID8gW3tmbjogby5vbmxvYWR9XSA6IFtdO1xuICAgICAgc2VsZi5fb25sb2FkZXJyb3IgPSBvLm9ubG9hZGVycm9yID8gW3tmbjogby5vbmxvYWRlcnJvcn1dIDogW107XG4gICAgICBzZWxmLl9vbnBsYXllcnJvciA9IG8ub25wbGF5ZXJyb3IgPyBbe2ZuOiBvLm9ucGxheWVycm9yfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucGF1c2UgPSBvLm9ucGF1c2UgPyBbe2ZuOiBvLm9ucGF1c2V9XSA6IFtdO1xuICAgICAgc2VsZi5fb25wbGF5ID0gby5vbnBsYXkgPyBbe2ZuOiBvLm9ucGxheX1dIDogW107XG4gICAgICBzZWxmLl9vbnN0b3AgPSBvLm9uc3RvcCA/IFt7Zm46IG8ub25zdG9wfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubXV0ZSA9IG8ub25tdXRlID8gW3tmbjogby5vbm11dGV9XSA6IFtdO1xuICAgICAgc2VsZi5fb252b2x1bWUgPSBvLm9udm9sdW1lID8gW3tmbjogby5vbnZvbHVtZX1dIDogW107XG4gICAgICBzZWxmLl9vbnJhdGUgPSBvLm9ucmF0ZSA/IFt7Zm46IG8ub25yYXRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29uc2VlayA9IG8ub25zZWVrID8gW3tmbjogby5vbnNlZWt9XSA6IFtdO1xuICAgICAgc2VsZi5fb251bmxvY2sgPSBvLm9udW5sb2NrID8gW3tmbjogby5vbnVubG9ja31dIDogW107XG4gICAgICBzZWxmLl9vbnJlc3VtZSA9IFtdO1xuXG4gICAgICAvLyBXZWIgQXVkaW8gb3IgSFRNTDUgQXVkaW8/XG4gICAgICBzZWxmLl93ZWJBdWRpbyA9IEhvd2xlci51c2luZ1dlYkF1ZGlvICYmICFzZWxmLl9odG1sNTtcblxuICAgICAgLy8gQXV0b21hdGljYWxseSB0cnkgdG8gZW5hYmxlIGF1ZGlvLlxuICAgICAgaWYgKHR5cGVvZiBIb3dsZXIuY3R4ICE9PSAndW5kZWZpbmVkJyAmJiBIb3dsZXIuY3R4ICYmIEhvd2xlci5hdXRvVW5sb2NrKSB7XG4gICAgICAgIEhvd2xlci5fdW5sb2NrQXVkaW8oKTtcbiAgICAgIH1cblxuICAgICAgLy8gS2VlcCB0cmFjayBvZiB0aGlzIEhvd2wgZ3JvdXAgaW4gdGhlIGdsb2JhbCBjb250cm9sbGVyLlxuICAgICAgSG93bGVyLl9ob3dscy5wdXNoKHNlbGYpO1xuXG4gICAgICAvLyBJZiB0aGV5IHNlbGVjdGVkIGF1dG9wbGF5LCBhZGQgYSBwbGF5IGV2ZW50IHRvIHRoZSBsb2FkIHF1ZXVlLlxuICAgICAgaWYgKHNlbGYuX2F1dG9wbGF5KSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAncGxheScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYucGxheSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vIExvYWQgdGhlIHNvdXJjZSBmaWxlIHVubGVzcyBvdGhlcndpc2Ugc3BlY2lmaWVkLlxuICAgICAgaWYgKHNlbGYuX3ByZWxvYWQgJiYgc2VsZi5fcHJlbG9hZCAhPT0gJ25vbmUnKSB7XG4gICAgICAgIHNlbGYubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogTG9hZCB0aGUgYXVkaW8gZmlsZS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgbG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgdXJsID0gbnVsbDtcblxuICAgICAgLy8gSWYgbm8gYXVkaW8gaXMgYXZhaWxhYmxlLCBxdWl0IGltbWVkaWF0ZWx5LlxuICAgICAgaWYgKEhvd2xlci5ub0F1ZGlvKSB7XG4gICAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdObyBhdWRpbyBzdXBwb3J0LicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSBvdXIgc291cmNlIGlzIGluIGFuIGFycmF5LlxuICAgICAgaWYgKHR5cGVvZiBzZWxmLl9zcmMgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHNlbGYuX3NyYyA9IFtzZWxmLl9zcmNdO1xuICAgICAgfVxuXG4gICAgICAvLyBMb29wIHRocm91Z2ggdGhlIHNvdXJjZXMgYW5kIHBpY2sgdGhlIGZpcnN0IG9uZSB0aGF0IGlzIGNvbXBhdGlibGUuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc3JjLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBleHQsIHN0cjtcblxuICAgICAgICBpZiAoc2VsZi5fZm9ybWF0ICYmIHNlbGYuX2Zvcm1hdFtpXSkge1xuICAgICAgICAgIC8vIElmIGFuIGV4dGVuc2lvbiB3YXMgc3BlY2lmaWVkLCB1c2UgdGhhdCBpbnN0ZWFkLlxuICAgICAgICAgIGV4dCA9IHNlbGYuX2Zvcm1hdFtpXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHNvdXJjZSBpcyBhIHN0cmluZy5cbiAgICAgICAgICBzdHIgPSBzZWxmLl9zcmNbaV07XG4gICAgICAgICAgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm9uLXN0cmluZyBmb3VuZCBpbiBzZWxlY3RlZCBhdWRpbyBzb3VyY2VzIC0gaWdub3JpbmcuJyk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBFeHRyYWN0IHRoZSBmaWxlIGV4dGVuc2lvbiBmcm9tIHRoZSBVUkwgb3IgYmFzZTY0IGRhdGEgVVJJLlxuICAgICAgICAgIGV4dCA9IC9eZGF0YTphdWRpb1xcLyhbXjssXSspOy9pLmV4ZWMoc3RyKTtcbiAgICAgICAgICBpZiAoIWV4dCkge1xuICAgICAgICAgICAgZXh0ID0gL1xcLihbXi5dKykkLy5leGVjKHN0ci5zcGxpdCgnPycsIDEpWzBdKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoZXh0KSB7XG4gICAgICAgICAgICBleHQgPSBleHRbMV0udG9Mb3dlckNhc2UoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb2cgYSB3YXJuaW5nIGlmIG5vIGV4dGVuc2lvbiB3YXMgZm91bmQuXG4gICAgICAgIGlmICghZXh0KSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKCdObyBmaWxlIGV4dGVuc2lvbiB3YXMgZm91bmQuIENvbnNpZGVyIHVzaW5nIHRoZSBcImZvcm1hdFwiIHByb3BlcnR5IG9yIHNwZWNpZnkgYW4gZXh0ZW5zaW9uLicpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ2hlY2sgaWYgdGhpcyBleHRlbnNpb24gaXMgYXZhaWxhYmxlLlxuICAgICAgICBpZiAoZXh0ICYmIEhvd2xlci5jb2RlY3MoZXh0KSkge1xuICAgICAgICAgIHVybCA9IHNlbGYuX3NyY1tpXTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoIXVybCkge1xuICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm8gY29kZWMgc3VwcG9ydCBmb3Igc2VsZWN0ZWQgYXVkaW8gc291cmNlcy4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBzZWxmLl9zcmMgPSB1cmw7XG4gICAgICBzZWxmLl9zdGF0ZSA9ICdsb2FkaW5nJztcblxuICAgICAgLy8gSWYgdGhlIGhvc3RpbmcgcGFnZSBpcyBIVFRQUyBhbmQgdGhlIHNvdXJjZSBpc24ndCxcbiAgICAgIC8vIGRyb3AgZG93biB0byBIVE1MNSBBdWRpbyB0byBhdm9pZCBNaXhlZCBDb250ZW50IGVycm9ycy5cbiAgICAgIGlmICh3aW5kb3cubG9jYXRpb24ucHJvdG9jb2wgPT09ICdodHRwczonICYmIHVybC5zbGljZSgwLCA1KSA9PT0gJ2h0dHA6Jykge1xuICAgICAgICBzZWxmLl9odG1sNSA9IHRydWU7XG4gICAgICAgIHNlbGYuX3dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIENyZWF0ZSBhIG5ldyBzb3VuZCBvYmplY3QgYW5kIGFkZCBpdCB0byB0aGUgcG9vbC5cbiAgICAgIG5ldyBTb3VuZChzZWxmKTtcblxuICAgICAgLy8gTG9hZCBhbmQgZGVjb2RlIHRoZSBhdWRpbyBkYXRhIGZvciBwbGF5YmFjay5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICBsb2FkQnVmZmVyKHNlbGYpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUGxheSBhIHNvdW5kIG9yIHJlc3VtZSBwcmV2aW91cyBwbGF5YmFjay5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmcvTnVtYmVyfSBzcHJpdGUgICBTcHJpdGUgbmFtZSBmb3Igc3ByaXRlIHBsYXliYWNrIG9yIHNvdW5kIGlkIHRvIGNvbnRpbnVlIHByZXZpb3VzLlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IGludGVybmFsIEludGVybmFsIFVzZTogdHJ1ZSBwcmV2ZW50cyBldmVudCBmaXJpbmcuXG4gICAgICogQHJldHVybiB7TnVtYmVyfSAgICAgICAgICBTb3VuZCBJRC5cbiAgICAgKi9cbiAgICBwbGF5OiBmdW5jdGlvbihzcHJpdGUsIGludGVybmFsKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgaWQgPSBudWxsO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgaWYgYSBzcHJpdGUsIHNvdW5kIGlkIG9yIG5vdGhpbmcgd2FzIHBhc3NlZFxuICAgICAgaWYgKHR5cGVvZiBzcHJpdGUgPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlkID0gc3ByaXRlO1xuICAgICAgICBzcHJpdGUgPSBudWxsO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygc3ByaXRlID09PSAnc3RyaW5nJyAmJiBzZWxmLl9zdGF0ZSA9PT0gJ2xvYWRlZCcgJiYgIXNlbGYuX3Nwcml0ZVtzcHJpdGVdKSB7XG4gICAgICAgIC8vIElmIHRoZSBwYXNzZWQgc3ByaXRlIGRvZXNuJ3QgZXhpc3QsIGRvIG5vdGhpbmcuXG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygc3ByaXRlID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAvLyBVc2UgdGhlIGRlZmF1bHQgc291bmQgc3ByaXRlIChwbGF5cyB0aGUgZnVsbCBhdWRpbyBsZW5ndGgpLlxuICAgICAgICBzcHJpdGUgPSAnX19kZWZhdWx0JztcblxuICAgICAgICAvLyBDaGVjayBpZiB0aGVyZSBpcyBhIHNpbmdsZSBwYXVzZWQgc291bmQgdGhhdCBpc24ndCBlbmRlZC5cbiAgICAgICAgLy8gSWYgdGhlcmUgaXMsIHBsYXkgdGhhdCBzb3VuZC4gSWYgbm90LCBjb250aW51ZSBhcyB1c3VhbC5cbiAgICAgICAgaWYgKCFzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHZhciBudW0gPSAwO1xuICAgICAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX3BhdXNlZCAmJiAhc2VsZi5fc291bmRzW2ldLl9lbmRlZCkge1xuICAgICAgICAgICAgICBudW0rKztcbiAgICAgICAgICAgICAgaWQgPSBzZWxmLl9zb3VuZHNbaV0uX2lkO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChudW0gPT09IDEpIHtcbiAgICAgICAgICAgIHNwcml0ZSA9IG51bGw7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlkID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gR2V0IHRoZSBzZWxlY3RlZCBub2RlLCBvciBnZXQgb25lIGZyb20gdGhlIHBvb2wuXG4gICAgICB2YXIgc291bmQgPSBpZCA/IHNlbGYuX3NvdW5kQnlJZChpZCkgOiBzZWxmLl9pbmFjdGl2ZVNvdW5kKCk7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBkb2Vzbid0IGV4aXN0LCBkbyBub3RoaW5nLlxuICAgICAgaWYgKCFzb3VuZCkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cblxuICAgICAgLy8gU2VsZWN0IHRoZSBzcHJpdGUgZGVmaW5pdGlvbi5cbiAgICAgIGlmIChpZCAmJiAhc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHNvdW5kLl9zcHJpdGUgfHwgJ19fZGVmYXVsdCc7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCB3ZSBtdXN0IHdhaXQgdG8gZ2V0IHRoZSBhdWRpbydzIGR1cmF0aW9uLlxuICAgICAgLy8gV2UgYWxzbyBuZWVkIHRvIHdhaXQgdG8gbWFrZSBzdXJlIHdlIGRvbid0IHJ1biBpbnRvIHJhY2UgY29uZGl0aW9ucyB3aXRoXG4gICAgICAvLyB0aGUgb3JkZXIgb2YgZnVuY3Rpb24gY2FsbHMuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnKSB7XG4gICAgICAgIC8vIFNldCB0aGUgc3ByaXRlIHZhbHVlIG9uIHRoaXMgc291bmQuXG4gICAgICAgIHNvdW5kLl9zcHJpdGUgPSBzcHJpdGU7XG5cbiAgICAgICAgLy8gTWFyayB0aGlzIHNvdW5kIGFzIG5vdCBlbmRlZCBpbiBjYXNlIGFub3RoZXIgc291bmQgaXMgcGxheWVkIGJlZm9yZSB0aGlzIG9uZSBsb2Fkcy5cbiAgICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG5cbiAgICAgICAgLy8gQWRkIHRoZSBzb3VuZCB0byB0aGUgcXVldWUgdG8gYmUgcGxheWVkIG9uIGxvYWQuXG4gICAgICAgIHZhciBzb3VuZElkID0gc291bmQuX2lkO1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ3BsYXknLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLnBsYXkoc291bmRJZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc291bmRJZDtcbiAgICAgIH1cblxuICAgICAgLy8gRG9uJ3QgcGxheSB0aGUgc291bmQgaWYgYW4gaWQgd2FzIHBhc3NlZCBhbmQgaXQgaXMgYWxyZWFkeSBwbGF5aW5nLlxuICAgICAgaWYgKGlkICYmICFzb3VuZC5fcGF1c2VkKSB7XG4gICAgICAgIC8vIFRyaWdnZXIgdGhlIHBsYXkgZXZlbnQsIGluIG9yZGVyIHRvIGtlZXAgaXRlcmF0aW5nIHRocm91Z2ggcXVldWUuXG4gICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoJ3BsYXknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBzb3VuZC5faWQ7XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgQXVkaW9Db250ZXh0IGlzbid0IHN1c3BlbmRlZCwgYW5kIHJlc3VtZSBpdCBpZiBpdCBpcy5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICBIb3dsZXIuX2F1dG9SZXN1bWUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gRGV0ZXJtaW5lIGhvdyBsb25nIHRvIHBsYXkgZm9yIGFuZCB3aGVyZSB0byBzdGFydCBwbGF5aW5nLlxuICAgICAgdmFyIHNlZWsgPSBNYXRoLm1heCgwLCBzb3VuZC5fc2VlayA+IDAgPyBzb3VuZC5fc2VlayA6IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzBdIC8gMTAwMCk7XG4gICAgICB2YXIgZHVyYXRpb24gPSBNYXRoLm1heCgwLCAoKHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzBdICsgc2VsZi5fc3ByaXRlW3Nwcml0ZV1bMV0pIC8gMTAwMCkgLSBzZWVrKTtcbiAgICAgIHZhciB0aW1lb3V0ID0gKGR1cmF0aW9uICogMTAwMCkgLyBNYXRoLmFicyhzb3VuZC5fcmF0ZSk7XG4gICAgICB2YXIgc3RhcnQgPSBzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSAvIDEwMDA7XG4gICAgICB2YXIgc3RvcCA9IChzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzFdKSAvIDEwMDA7XG4gICAgICBzb3VuZC5fc3ByaXRlID0gc3ByaXRlO1xuXG4gICAgICAvLyBNYXJrIHRoZSBzb3VuZCBhcyBlbmRlZCBpbnN0YW50bHkgc28gdGhhdCB0aGlzIGFzeW5jIHBsYXliYWNrXG4gICAgICAvLyBkb2Vzbid0IGdldCBncmFiYmVkIGJ5IGFub3RoZXIgY2FsbCB0byBwbGF5IHdoaWxlIHRoaXMgb25lIHdhaXRzIHRvIHN0YXJ0LlxuICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG5cbiAgICAgIC8vIFVwZGF0ZSB0aGUgcGFyYW1ldGVycyBvZiB0aGUgc291bmQuXG4gICAgICB2YXIgc2V0UGFyYW1zID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHNvdW5kLl9wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgc291bmQuX3NlZWsgPSBzZWVrO1xuICAgICAgICBzb3VuZC5fc3RhcnQgPSBzdGFydDtcbiAgICAgICAgc291bmQuX3N0b3AgPSBzdG9wO1xuICAgICAgICBzb3VuZC5fbG9vcCA9ICEhKHNvdW5kLl9sb29wIHx8IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzJdKTtcbiAgICAgIH07XG5cbiAgICAgIC8vIEVuZCB0aGUgc291bmQgaW5zdGFudGx5IGlmIHNlZWsgaXMgYXQgdGhlIGVuZC5cbiAgICAgIGlmIChzZWVrID49IHN0b3ApIHtcbiAgICAgICAgc2VsZi5fZW5kZWQoc291bmQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEJlZ2luIHRoZSBhY3R1YWwgcGxheWJhY2suXG4gICAgICB2YXIgbm9kZSA9IHNvdW5kLl9ub2RlO1xuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgIC8vIEZpcmUgdGhpcyB3aGVuIHRoZSBzb3VuZCBpcyByZWFkeSB0byBwbGF5IHRvIGJlZ2luIFdlYiBBdWRpbyBwbGF5YmFjay5cbiAgICAgICAgdmFyIHBsYXlXZWJBdWRpbyA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgc2V0UGFyYW1zKCk7XG4gICAgICAgICAgc2VsZi5fcmVmcmVzaEJ1ZmZlcihzb3VuZCk7XG5cbiAgICAgICAgICAvLyBTZXR1cCB0aGUgcGxheWJhY2sgcGFyYW1zLlxuICAgICAgICAgIHZhciB2b2wgPSAoc291bmQuX211dGVkIHx8IHNlbGYuX211dGVkKSA/IDAgOiBzb3VuZC5fdm9sdW1lO1xuICAgICAgICAgIG5vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2wsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICAgICAgLy8gUGxheSB0aGUgc291bmQgdXNpbmcgdGhlIHN1cHBvcnRlZCBtZXRob2QuXG4gICAgICAgICAgaWYgKHR5cGVvZiBub2RlLmJ1ZmZlclNvdXJjZS5zdGFydCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIHNvdW5kLl9sb29wID8gbm9kZS5idWZmZXJTb3VyY2Uubm90ZUdyYWluT24oMCwgc2VlaywgODY0MDApIDogbm9kZS5idWZmZXJTb3VyY2Uubm90ZUdyYWluT24oMCwgc2VlaywgZHVyYXRpb24pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzb3VuZC5fbG9vcCA/IG5vZGUuYnVmZmVyU291cmNlLnN0YXJ0KDAsIHNlZWssIDg2NDAwKSA6IG5vZGUuYnVmZmVyU291cmNlLnN0YXJ0KDAsIHNlZWssIGR1cmF0aW9uKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBTdGFydCBhIG5ldyB0aW1lciBpZiBub25lIGlzIHByZXNlbnQuXG4gICAgICAgICAgaWYgKHRpbWVvdXQgIT09IEluZmluaXR5KSB7XG4gICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IHNldFRpbWVvdXQoc2VsZi5fZW5kZWQuYmluZChzZWxmLCBzb3VuZCksIHRpbWVvdXQpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgICAgIH0sIDApO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICBpZiAoSG93bGVyLnN0YXRlID09PSAncnVubmluZycgJiYgSG93bGVyLmN0eC5zdGF0ZSAhPT0gJ2ludGVycnVwdGVkJykge1xuICAgICAgICAgIHBsYXlXZWJBdWRpbygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFdhaXQgZm9yIHRoZSBhdWRpbyBjb250ZXh0IHRvIHJlc3VtZSBiZWZvcmUgcGxheWluZy5cbiAgICAgICAgICBzZWxmLm9uY2UoJ3Jlc3VtZScsIHBsYXlXZWJBdWRpbyk7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kLl9pZCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEZpcmUgdGhpcyB3aGVuIHRoZSBzb3VuZCBpcyByZWFkeSB0byBwbGF5IHRvIGJlZ2luIEhUTUw1IEF1ZGlvIHBsYXliYWNrLlxuICAgICAgICB2YXIgcGxheUh0bWw1ID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgbm9kZS5jdXJyZW50VGltZSA9IHNlZWs7XG4gICAgICAgICAgbm9kZS5tdXRlZCA9IHNvdW5kLl9tdXRlZCB8fCBzZWxmLl9tdXRlZCB8fCBIb3dsZXIuX211dGVkIHx8IG5vZGUubXV0ZWQ7XG4gICAgICAgICAgbm9kZS52b2x1bWUgPSBzb3VuZC5fdm9sdW1lICogSG93bGVyLnZvbHVtZSgpO1xuICAgICAgICAgIG5vZGUucGxheWJhY2tSYXRlID0gc291bmQuX3JhdGU7XG5cbiAgICAgICAgICAvLyBTb21lIGJyb3dzZXJzIHdpbGwgdGhyb3cgYW4gZXJyb3IgaWYgdGhpcyBpcyBjYWxsZWQgd2l0aG91dCB1c2VyIGludGVyYWN0aW9uLlxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICB2YXIgcGxheSA9IG5vZGUucGxheSgpO1xuXG4gICAgICAgICAgICAvLyBTdXBwb3J0IG9sZGVyIGJyb3dzZXJzIHRoYXQgZG9uJ3Qgc3VwcG9ydCBwcm9taXNlcywgYW5kIHRodXMgZG9uJ3QgaGF2ZSB0aGlzIGlzc3VlLlxuICAgICAgICAgICAgaWYgKHBsYXkgJiYgdHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmIChwbGF5IGluc3RhbmNlb2YgUHJvbWlzZSB8fCB0eXBlb2YgcGxheS50aGVuID09PSAnZnVuY3Rpb24nKSkge1xuICAgICAgICAgICAgICAvLyBJbXBsZW1lbnRzIGEgbG9jayB0byBwcmV2ZW50IERPTUV4Y2VwdGlvbjogVGhlIHBsYXkoKSByZXF1ZXN0IHdhcyBpbnRlcnJ1cHRlZCBieSBhIGNhbGwgdG8gcGF1c2UoKS5cbiAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSB0cnVlO1xuXG4gICAgICAgICAgICAgIC8vIFNldCBwYXJhbSB2YWx1ZXMgaW1tZWRpYXRlbHkuXG4gICAgICAgICAgICAgIHNldFBhcmFtcygpO1xuXG4gICAgICAgICAgICAgIC8vIFJlbGVhc2VzIHRoZSBsb2NrIGFuZCBleGVjdXRlcyBxdWV1ZWQgYWN0aW9ucy5cbiAgICAgICAgICAgICAgcGxheVxuICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgIG5vZGUuX3VubG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5jYXRjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5ZXJyb3InLCBzb3VuZC5faWQsICdQbGF5YmFjayB3YXMgdW5hYmxlIHRvIHN0YXJ0LiBUaGlzIGlzIG1vc3QgY29tbW9ubHkgYW4gaXNzdWUgJyArXG4gICAgICAgICAgICAgICAgICAgICdvbiBtb2JpbGUgZGV2aWNlcyBhbmQgQ2hyb21lIHdoZXJlIHBsYXliYWNrIHdhcyBub3Qgd2l0aGluIGEgdXNlciBpbnRlcmFjdGlvbi4nKTtcblxuICAgICAgICAgICAgICAgICAgLy8gUmVzZXQgdGhlIGVuZGVkIGFuZCBwYXVzZWQgdmFsdWVzLlxuICAgICAgICAgICAgICAgICAgc291bmQuX2VuZGVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcbiAgICAgICAgICAgICAgc2V0UGFyYW1zKCk7XG4gICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBTZXR0aW5nIHJhdGUgYmVmb3JlIHBsYXlpbmcgd29uJ3Qgd29yayBpbiBJRSwgc28gd2Ugc2V0IGl0IGFnYWluIGhlcmUuXG4gICAgICAgICAgICBub2RlLnBsYXliYWNrUmF0ZSA9IHNvdW5kLl9yYXRlO1xuXG4gICAgICAgICAgICAvLyBJZiB0aGUgbm9kZSBpcyBzdGlsbCBwYXVzZWQsIHRoZW4gd2UgY2FuIGFzc3VtZSB0aGVyZSB3YXMgYSBwbGF5YmFjayBpc3N1ZS5cbiAgICAgICAgICAgIGlmIChub2RlLnBhdXNlZCkge1xuICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5ZXJyb3InLCBzb3VuZC5faWQsICdQbGF5YmFjayB3YXMgdW5hYmxlIHRvIHN0YXJ0LiBUaGlzIGlzIG1vc3QgY29tbW9ubHkgYW4gaXNzdWUgJyArXG4gICAgICAgICAgICAgICAgJ29uIG1vYmlsZSBkZXZpY2VzIGFuZCBDaHJvbWUgd2hlcmUgcGxheWJhY2sgd2FzIG5vdCB3aXRoaW4gYSB1c2VyIGludGVyYWN0aW9uLicpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFNldHVwIHRoZSBlbmQgdGltZXIgb24gc3ByaXRlcyBvciBsaXN0ZW4gZm9yIHRoZSBlbmRlZCBldmVudC5cbiAgICAgICAgICAgIGlmIChzcHJpdGUgIT09ICdfX2RlZmF1bHQnIHx8IHNvdW5kLl9sb29wKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdID0gc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgdGltZW91dCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIC8vIEZpcmUgZW5kZWQgb24gdGhpcyBhdWRpbyBub2RlLlxuICAgICAgICAgICAgICAgIHNlbGYuX2VuZGVkKHNvdW5kKTtcblxuICAgICAgICAgICAgICAgIC8vIENsZWFyIHRoaXMgbGlzdGVuZXIuXG4gICAgICAgICAgICAgICAgbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlbmRlZCcsIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdLCBmYWxzZSk7XG4gICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgIG5vZGUuYWRkRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheWVycm9yJywgc291bmQuX2lkLCBlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICAvLyBJZiB0aGlzIGlzIHN0cmVhbWluZyBhdWRpbywgbWFrZSBzdXJlIHRoZSBzcmMgaXMgc2V0IGFuZCBsb2FkIGFnYWluLlxuICAgICAgICBpZiAobm9kZS5zcmMgPT09ICdkYXRhOmF1ZGlvL3dhdjtiYXNlNjQsVWtsR1JpZ0FBQUJYUVZaRlptMTBJQklBQUFBQkFBRUFSS3dBQUloWUFRQUNBQkFBQUFCa1lYUmhBZ0FBQUFFQScpIHtcbiAgICAgICAgICBub2RlLnNyYyA9IHNlbGYuX3NyYztcbiAgICAgICAgICBub2RlLmxvYWQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFBsYXkgaW1tZWRpYXRlbHkgaWYgcmVhZHksIG9yIHdhaXQgZm9yIHRoZSAnY2FucGxheXRocm91Z2gnZSB2ZW50LlxuICAgICAgICB2YXIgbG9hZGVkTm9SZWFkeVN0YXRlID0gKHdpbmRvdyAmJiB3aW5kb3cuZWplY3RhKSB8fCAoIW5vZGUucmVhZHlTdGF0ZSAmJiBIb3dsZXIuX25hdmlnYXRvci5pc0NvY29vbkpTKTtcbiAgICAgICAgaWYgKG5vZGUucmVhZHlTdGF0ZSA+PSAzIHx8IGxvYWRlZE5vUmVhZHlTdGF0ZSkge1xuICAgICAgICAgIHBsYXlIdG1sNSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcbiAgICAgICAgICBzZWxmLl9zdGF0ZSA9ICdsb2FkaW5nJztcblxuICAgICAgICAgIHZhciBsaXN0ZW5lciA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgICAgICAgIFxuICAgICAgICAgICAgLy8gQmVnaW4gcGxheWJhY2suXG4gICAgICAgICAgICBwbGF5SHRtbDUoKTtcblxuICAgICAgICAgICAgLy8gQ2xlYXIgdGhpcyBsaXN0ZW5lci5cbiAgICAgICAgICAgIG5vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgbGlzdGVuZXIsIGZhbHNlKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIG5vZGUuYWRkRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgbGlzdGVuZXIsIGZhbHNlKTtcblxuICAgICAgICAgIC8vIENhbmNlbCB0aGUgZW5kIHRpbWVyLlxuICAgICAgICAgIHNlbGYuX2NsZWFyVGltZXIoc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc291bmQuX2lkO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBQYXVzZSBwbGF5YmFjayBhbmQgc2F2ZSBjdXJyZW50IHBvc2l0aW9uLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElEIChlbXB0eSB0byBwYXVzZSBhbGwgaW4gZ3JvdXApLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgcGF1c2U6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkIG9yIGEgcGxheSgpIHByb21pc2UgaXMgcGVuZGluZywgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIHBhdXNlIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcgfHwgc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdwYXVzZScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYucGF1c2UoaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIGlkIGlzIHBhc3NlZCwgZ2V0IGFsbCBJRCdzIHRvIGJlIHBhdXNlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gQ2xlYXIgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZHNbaV0pO1xuXG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCAmJiAhc291bmQuX3BhdXNlZCkge1xuICAgICAgICAgIC8vIFJlc2V0IHRoZSBzZWVrIHBvc2l0aW9uLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc2VsZi5zZWVrKGlkc1tpXSk7XG4gICAgICAgICAgc291bmQuX3JhdGVTZWVrID0gMDtcbiAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFN0b3AgY3VycmVudGx5IHJ1bm5pbmcgZmFkZXMuXG4gICAgICAgICAgc2VsZi5fc3RvcEZhZGUoaWRzW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgc291bmQgaGFzIGJlZW4gY3JlYXRlZC5cbiAgICAgICAgICAgICAgaWYgKCFzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UpIHtcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlmICh0eXBlb2Ygc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLm5vdGVPZmYoMCk7XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AoMCk7XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgfSBlbHNlIGlmICghaXNOYU4oc291bmQuX25vZGUuZHVyYXRpb24pIHx8IHNvdW5kLl9ub2RlLmR1cmF0aW9uID09PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5wYXVzZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEZpcmUgdGhlIHBhdXNlIGV2ZW50LCB1bmxlc3MgYHRydWVgIGlzIHBhc3NlZCBhcyB0aGUgMm5kIGFyZ3VtZW50LlxuICAgICAgICBpZiAoIWFyZ3VtZW50c1sxXSkge1xuICAgICAgICAgIHNlbGYuX2VtaXQoJ3BhdXNlJywgc291bmQgPyBzb3VuZC5faWQgOiBudWxsKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RvcCBwbGF5YmFjayBhbmQgcmVzZXQgdG8gc3RhcnQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBUaGUgc291bmQgSUQgKGVtcHR5IHRvIHN0b3AgYWxsIGluIGdyb3VwKS5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBpbnRlcm5hbCBJbnRlcm5hbCBVc2U6IHRydWUgcHJldmVudHMgZXZlbnQgZmlyaW5nLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgc3RvcDogZnVuY3Rpb24oaWQsIGludGVybmFsKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gc3RvcCB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnc3RvcCcsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuc3RvcChpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgc3RvcHBlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gQ2xlYXIgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZHNbaV0pO1xuXG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgIC8vIFJlc2V0IHRoZSBzZWVrIHBvc2l0aW9uLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgICAgc291bmQuX3JhdGVTZWVrID0gMDtcbiAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgICBzb3VuZC5fZW5kZWQgPSB0cnVlO1xuXG4gICAgICAgICAgLy8gU3RvcCBjdXJyZW50bHkgcnVubmluZyBmYWRlcy5cbiAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZHNbaV0pO1xuXG4gICAgICAgICAgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgICAgLy8gTWFrZSBzdXJlIHRoZSBzb3VuZCdzIEF1ZGlvQnVmZmVyU291cmNlTm9kZSBoYXMgYmVlbiBjcmVhdGVkLlxuICAgICAgICAgICAgICBpZiAoc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uuc3RvcCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5ub3RlT2ZmKDApO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uuc3RvcCgwKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgICAgICAgICBzZWxmLl9jbGVhbkJ1ZmZlcihzb3VuZC5fbm9kZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIWlzTmFOKHNvdW5kLl9ub2RlLmR1cmF0aW9uKSB8fCBzb3VuZC5fbm9kZS5kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuY3VycmVudFRpbWUgPSBzb3VuZC5fc3RhcnQgfHwgMDtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUucGF1c2UoKTtcblxuICAgICAgICAgICAgICAvLyBJZiB0aGlzIGlzIGEgbGl2ZSBzdHJlYW0sIHN0b3AgZG93bmxvYWQgb25jZSB0aGUgYXVkaW8gaXMgc3RvcHBlZC5cbiAgICAgICAgICAgICAgaWYgKHNvdW5kLl9ub2RlLmR1cmF0aW9uID09PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgICAgIHNlbGYuX2NsZWFyU291bmQoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKCFpbnRlcm5hbCkge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgnc3RvcCcsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBNdXRlL3VubXV0ZSBhIHNpbmdsZSBzb3VuZCBvciBhbGwgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBtdXRlZCBTZXQgdG8gdHJ1ZSB0byBtdXRlIGFuZCBmYWxzZSB0byB1bm11dGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAgICBUaGUgc291bmQgSUQgdG8gdXBkYXRlIChvbWl0IHRvIG11dGUvdW5tdXRlIGFsbCkuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBtdXRlOiBmdW5jdGlvbihtdXRlZCwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBtdXRlIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCd8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ211dGUnLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLm11dGUobXV0ZWQsIGlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiBhcHBseWluZyBtdXRlL3VubXV0ZSB0byBhbGwgc291bmRzLCB1cGRhdGUgdGhlIGdyb3VwJ3MgdmFsdWUuXG4gICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBpZiAodHlwZW9mIG11dGVkID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICBzZWxmLl9tdXRlZCA9IG11dGVkO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzZWxmLl9tdXRlZDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBJZiBubyBpZCBpcyBwYXNzZWQsIGdldCBhbGwgSUQncyB0byBiZSBtdXRlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgc291bmQuX211dGVkID0gbXV0ZWQ7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgYWN0aXZlIGZhZGUgYW5kIHNldCB0aGUgdm9sdW1lIHRvIHRoZSBlbmQgdmFsdWUuXG4gICAgICAgICAgaWYgKHNvdW5kLl9pbnRlcnZhbCkge1xuICAgICAgICAgICAgc2VsZi5fc3RvcEZhZGUoc291bmQuX2lkKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUobXV0ZWQgPyAwIDogc291bmQuX3ZvbHVtZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUubXV0ZWQgPSBIb3dsZXIuX211dGVkID8gdHJ1ZSA6IG11dGVkO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHNlbGYuX2VtaXQoJ211dGUnLCBzb3VuZC5faWQpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSB2b2x1bWUgb2YgdGhpcyBzb3VuZCBvciBvZiB0aGUgSG93bCBncm91cC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgdm9sdW1lKCkgLT4gUmV0dXJucyB0aGUgZ3JvdXAncyB2b2x1bWUgdmFsdWUuXG4gICAgICogICB2b2x1bWUoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgY3VycmVudCB2b2x1bWUuXG4gICAgICogICB2b2x1bWUodm9sKSAtPiBTZXRzIHRoZSB2b2x1bWUgb2YgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICB2b2x1bWUodm9sLCBpZCkgLT4gU2V0cyB0aGUgdm9sdW1lIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqL1xuICAgIHZvbHVtZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciB2b2wsIGlkO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoZSB2YWx1ZSBvZiB0aGUgZ3JvdXBzJyB2b2x1bWUuXG4gICAgICAgIHJldHVybiBzZWxmLl92b2x1bWU7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxIHx8IGFyZ3MubGVuZ3RoID09PSAyICYmIHR5cGVvZiBhcmdzWzFdID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgdm9sdW1lLlxuICAgICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoKTtcbiAgICAgICAgdmFyIGluZGV4ID0gaWRzLmluZGV4T2YoYXJnc1swXSk7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzBdLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdm9sID0gcGFyc2VGbG9hdChhcmdzWzBdKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgIHZvbCA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGhlIHZvbHVtZSBvciByZXR1cm4gdGhlIGN1cnJlbnQgdm9sdW1lLlxuICAgICAgdmFyIHNvdW5kO1xuICAgICAgaWYgKHR5cGVvZiB2b2wgIT09ICd1bmRlZmluZWQnICYmIHZvbCA+PSAwICYmIHZvbCA8PSAxKSB7XG4gICAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHZvbHVtZSB3aGVuIGNhcGFibGUuXG4gICAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCd8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgICAgZXZlbnQ6ICd2b2x1bWUnLFxuICAgICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgc2VsZi52b2x1bWUuYXBwbHkoc2VsZiwgYXJncyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAgdm9sdW1lLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFVwZGF0ZSBvbmUgb3IgYWxsIHZvbHVtZXMuXG4gICAgICAgIGlkID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8aWQubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgICAgc291bmQuX3ZvbHVtZSA9IHZvbDtcblxuICAgICAgICAgICAgLy8gU3RvcCBjdXJyZW50bHkgcnVubmluZyBmYWRlcy5cbiAgICAgICAgICAgIGlmICghYXJnc1syXSkge1xuICAgICAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZFtpXSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhc291bmQuX211dGVkKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoc291bmQuX25vZGUgJiYgIXNvdW5kLl9tdXRlZCkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS52b2x1bWUgPSB2b2wgKiBIb3dsZXIudm9sdW1lKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3ZvbHVtZScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZCA9IGlkID8gc2VsZi5fc291bmRCeUlkKGlkKSA6IHNlbGYuX3NvdW5kc1swXTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX3ZvbHVtZSA6IDA7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBGYWRlIGEgY3VycmVudGx5IHBsYXlpbmcgc291bmQgYmV0d2VlbiB0d28gdm9sdW1lcyAoaWYgbm8gaWQgaXMgcGFzc2VkLCBhbGwgc291bmRzIHdpbGwgZmFkZSkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBmcm9tIFRoZSB2YWx1ZSB0byBmYWRlIGZyb20gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gdG8gICBUaGUgdm9sdW1lIHRvIGZhZGUgdG8gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gbGVuICBUaW1lIGluIG1pbGxpc2Vjb25kcyB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICBUaGUgc291bmQgaWQgKG9taXQgdG8gZmFkZSBhbGwgc291bmRzKS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIGZhZGU6IGZ1bmN0aW9uKGZyb20sIHRvLCBsZW4sIGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gZmFkZSB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnZmFkZScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuZmFkZShmcm9tLCB0bywgbGVuLCBpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gTWFrZSBzdXJlIHRoZSB0by9mcm9tL2xlbiB2YWx1ZXMgYXJlIG51bWJlcnMuXG4gICAgICBmcm9tID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgcGFyc2VGbG9hdChmcm9tKSksIDEpO1xuICAgICAgdG8gPSBNYXRoLm1pbihNYXRoLm1heCgwLCBwYXJzZUZsb2F0KHRvKSksIDEpO1xuICAgICAgbGVuID0gcGFyc2VGbG9hdChsZW4pO1xuXG4gICAgICAvLyBTZXQgdGhlIHZvbHVtZSB0byB0aGUgc3RhcnQgcG9zaXRpb24uXG4gICAgICBzZWxmLnZvbHVtZShmcm9tLCBpZCk7XG5cbiAgICAgIC8vIEZhZGUgdGhlIHZvbHVtZSBvZiBvbmUgb3IgYWxsIHNvdW5kcy5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIC8vIENyZWF0ZSBhIGxpbmVhciBmYWRlIG9yIGZhbGwgYmFjayB0byB0aW1lb3V0cyB3aXRoIEhUTUw1IEF1ZGlvLlxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICAvLyBTdG9wIHRoZSBwcmV2aW91cyBmYWRlIGlmIG5vIHNwcml0ZSBpcyBiZWluZyB1c2VkIChvdGhlcndpc2UsIHZvbHVtZSBoYW5kbGVzIHRoaXMpLlxuICAgICAgICAgIGlmICghaWQpIHtcbiAgICAgICAgICAgIHNlbGYuX3N0b3BGYWRlKGlkc1tpXSk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gSWYgd2UgYXJlIHVzaW5nIFdlYiBBdWRpbywgbGV0IHRoZSBuYXRpdmUgbWV0aG9kcyBkbyB0aGUgYWN0dWFsIGZhZGUuXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmICFzb3VuZC5fbXV0ZWQpIHtcbiAgICAgICAgICAgIHZhciBjdXJyZW50VGltZSA9IEhvd2xlci5jdHguY3VycmVudFRpbWU7XG4gICAgICAgICAgICB2YXIgZW5kID0gY3VycmVudFRpbWUgKyAobGVuIC8gMTAwMCk7XG4gICAgICAgICAgICBzb3VuZC5fdm9sdW1lID0gZnJvbTtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUoZnJvbSwgY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgc291bmQuX25vZGUuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0bywgZW5kKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9zdGFydEZhZGVJbnRlcnZhbChzb3VuZCwgZnJvbSwgdG8sIGxlbiwgaWRzW2ldLCB0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RhcnRzIHRoZSBpbnRlcm5hbCBpbnRlcnZhbCB0byBmYWRlIGEgc291bmQuXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBzb3VuZCBSZWZlcmVuY2UgdG8gc291bmQgdG8gZmFkZS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGZyb20gVGhlIHZhbHVlIHRvIGZhZGUgZnJvbSAoMC4wIHRvIDEuMCkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSB0byAgIFRoZSB2b2x1bWUgdG8gZmFkZSB0byAoMC4wIHRvIDEuMCkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBsZW4gIFRpbWUgaW4gbWlsbGlzZWNvbmRzIHRvIGZhZGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAgIFRoZSBzb3VuZCBpZCB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IGlzR3JvdXAgICBJZiB0cnVlLCBzZXQgdGhlIHZvbHVtZSBvbiB0aGUgZ3JvdXAuXG4gICAgICovXG4gICAgX3N0YXJ0RmFkZUludGVydmFsOiBmdW5jdGlvbihzb3VuZCwgZnJvbSwgdG8sIGxlbiwgaWQsIGlzR3JvdXApIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciB2b2wgPSBmcm9tO1xuICAgICAgdmFyIGRpZmYgPSB0byAtIGZyb207XG4gICAgICB2YXIgc3RlcHMgPSBNYXRoLmFicyhkaWZmIC8gMC4wMSk7XG4gICAgICB2YXIgc3RlcExlbiA9IE1hdGgubWF4KDQsIChzdGVwcyA+IDApID8gbGVuIC8gc3RlcHMgOiBsZW4pO1xuICAgICAgdmFyIGxhc3RUaWNrID0gRGF0ZS5ub3coKTtcblxuICAgICAgLy8gU3RvcmUgdGhlIHZhbHVlIGJlaW5nIGZhZGVkIHRvLlxuICAgICAgc291bmQuX2ZhZGVUbyA9IHRvO1xuXG4gICAgICAvLyBVcGRhdGUgdGhlIHZvbHVtZSB2YWx1ZSBvbiBlYWNoIGludGVydmFsIHRpY2suXG4gICAgICBzb3VuZC5faW50ZXJ2YWwgPSBzZXRJbnRlcnZhbChmdW5jdGlvbigpIHtcbiAgICAgICAgLy8gVXBkYXRlIHRoZSB2b2x1bWUgYmFzZWQgb24gdGhlIHRpbWUgc2luY2UgdGhlIGxhc3QgdGljay5cbiAgICAgICAgdmFyIHRpY2sgPSAoRGF0ZS5ub3coKSAtIGxhc3RUaWNrKSAvIGxlbjtcbiAgICAgICAgbGFzdFRpY2sgPSBEYXRlLm5vdygpO1xuICAgICAgICB2b2wgKz0gZGlmZiAqIHRpY2s7XG5cbiAgICAgICAgLy8gUm91bmQgdG8gd2l0aGluIDIgZGVjaW1hbCBwb2ludHMuXG4gICAgICAgIHZvbCA9IE1hdGgucm91bmQodm9sICogMTAwKSAvIDEwMDtcblxuICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHZvbHVtZSBpcyBpbiB0aGUgcmlnaHQgYm91bmRzLlxuICAgICAgICBpZiAoZGlmZiA8IDApIHtcbiAgICAgICAgICB2b2wgPSBNYXRoLm1heCh0bywgdm9sKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2b2wgPSBNYXRoLm1pbih0bywgdm9sKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoYW5nZSB0aGUgdm9sdW1lLlxuICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBzb3VuZC5fdm9sdW1lID0gdm9sO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYudm9sdW1lKHZvbCwgc291bmQuX2lkLCB0cnVlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAncyB2b2x1bWUuXG4gICAgICAgIGlmIChpc0dyb3VwKSB7XG4gICAgICAgICAgc2VsZi5fdm9sdW1lID0gdm9sO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV2hlbiB0aGUgZmFkZSBpcyBjb21wbGV0ZSwgc3RvcCBpdCBhbmQgZmlyZSBldmVudC5cbiAgICAgICAgaWYgKCh0byA8IGZyb20gJiYgdm9sIDw9IHRvKSB8fCAodG8gPiBmcm9tICYmIHZvbCA+PSB0bykpIHtcbiAgICAgICAgICBjbGVhckludGVydmFsKHNvdW5kLl9pbnRlcnZhbCk7XG4gICAgICAgICAgc291bmQuX2ludGVydmFsID0gbnVsbDtcbiAgICAgICAgICBzb3VuZC5fZmFkZVRvID0gbnVsbDtcbiAgICAgICAgICBzZWxmLnZvbHVtZSh0bywgc291bmQuX2lkKTtcbiAgICAgICAgICBzZWxmLl9lbWl0KCdmYWRlJywgc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfSwgc3RlcExlbik7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEludGVybmFsIG1ldGhvZCB0aGF0IHN0b3BzIHRoZSBjdXJyZW50bHkgcGxheWluZyBmYWRlIHdoZW5cbiAgICAgKiBhIG5ldyBmYWRlIHN0YXJ0cywgdm9sdW1lIGlzIGNoYW5nZWQgb3IgdGhlIHNvdW5kIGlzIHN0b3BwZWQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBUaGUgc291bmQgaWQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfc3RvcEZhZGU6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuXG4gICAgICBpZiAoc291bmQgJiYgc291bmQuX2ludGVydmFsKSB7XG4gICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICB9XG5cbiAgICAgICAgY2xlYXJJbnRlcnZhbChzb3VuZC5faW50ZXJ2YWwpO1xuICAgICAgICBzb3VuZC5faW50ZXJ2YWwgPSBudWxsO1xuICAgICAgICBzZWxmLnZvbHVtZShzb3VuZC5fZmFkZVRvLCBpZCk7XG4gICAgICAgIHNvdW5kLl9mYWRlVG8gPSBudWxsO1xuICAgICAgICBzZWxmLl9lbWl0KCdmYWRlJywgaWQpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgbG9vcCBwYXJhbWV0ZXIgb24gYSBzb3VuZC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgbG9vcCgpIC0+IFJldHVybnMgdGhlIGdyb3VwJ3MgbG9vcCB2YWx1ZS5cbiAgICAgKiAgIGxvb3AoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgbG9vcCB2YWx1ZS5cbiAgICAgKiAgIGxvb3AobG9vcCkgLT4gU2V0cyB0aGUgbG9vcCB2YWx1ZSBmb3IgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICBsb29wKGxvb3AsIGlkKSAtPiBTZXRzIHRoZSBsb29wIHZhbHVlIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL0Jvb2xlYW59IFJldHVybnMgc2VsZiBvciBjdXJyZW50IGxvb3AgdmFsdWUuXG4gICAgICovXG4gICAgbG9vcDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciBsb29wLCBpZCwgc291bmQ7XG5cbiAgICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGZvciBsb29wIGFuZCBpZC5cbiAgICAgIGlmIChhcmdzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAvLyBSZXR1cm4gdGhlIGdyb3UncyBsb29wIHZhbHVlLlxuICAgICAgICByZXR1cm4gc2VsZi5fbG9vcDtcbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBhcmdzWzBdID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICBsb29wID0gYXJnc1swXTtcbiAgICAgICAgICBzZWxmLl9sb29wID0gbG9vcDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBSZXR1cm4gdGhpcyBzb3VuZCdzIGxvb3AgdmFsdWUuXG4gICAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQocGFyc2VJbnQoYXJnc1swXSwgMTApKTtcbiAgICAgICAgICByZXR1cm4gc291bmQgPyBzb3VuZC5fbG9vcCA6IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIGxvb3AgPSBhcmdzWzBdO1xuICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMV0sIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgbG9vcGVkLlxuICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICBzb3VuZC5fbG9vcCA9IGxvb3A7XG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3AgPSBsb29wO1xuICAgICAgICAgICAgaWYgKGxvb3ApIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BTdGFydCA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcEVuZCA9IHNvdW5kLl9zdG9wO1xuXG4gICAgICAgICAgICAgIC8vIElmIHBsYXlpbmcsIHJlc3RhcnQgcGxheWJhY2sgdG8gZW5zdXJlIGxvb3BpbmcgdXBkYXRlcy5cbiAgICAgICAgICAgICAgaWYgKHNlbGYucGxheWluZyhpZHNbaV0pKSB7XG4gICAgICAgICAgICAgICAgc2VsZi5wYXVzZShpZHNbaV0sIHRydWUpO1xuICAgICAgICAgICAgICAgIHNlbGYucGxheShpZHNbaV0sIHRydWUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSBwbGF5YmFjayByYXRlIG9mIGEgc291bmQuIFRoaXMgbWV0aG9kIGNhbiBvcHRpb25hbGx5IHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICAgKiAgIHJhdGUoKSAtPiBSZXR1cm5zIHRoZSBmaXJzdCBzb3VuZCBub2RlJ3MgY3VycmVudCBwbGF5YmFjayByYXRlLlxuICAgICAqICAgcmF0ZShpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyBjdXJyZW50IHBsYXliYWNrIHJhdGUuXG4gICAgICogICByYXRlKHJhdGUpIC0+IFNldHMgdGhlIHBsYXliYWNrIHJhdGUgb2YgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICByYXRlKHJhdGUsIGlkKSAtPiBTZXRzIHRoZSBwbGF5YmFjayByYXRlIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHBsYXliYWNrIHJhdGUuXG4gICAgICovXG4gICAgcmF0ZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciByYXRlLCBpZDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIHRoZSB2YWx1ZXMgYmFzZWQgb24gYXJndW1lbnRzLlxuICAgICAgaWYgKGFyZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIC8vIFdlIHdpbGwgc2ltcGx5IHJldHVybiB0aGUgY3VycmVudCByYXRlIG9mIHRoZSBmaXJzdCBub2RlLlxuICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIC8vIEZpcnN0IGNoZWNrIGlmIHRoaXMgaXMgYW4gSUQsIGFuZCBpZiBub3QsIGFzc3VtZSBpdCBpcyBhIG5ldyByYXRlIHZhbHVlLlxuICAgICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoKTtcbiAgICAgICAgdmFyIGluZGV4ID0gaWRzLmluZGV4T2YoYXJnc1swXSk7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzBdLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmF0ZSA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgcmF0ZSA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGhlIHBsYXliYWNrIHJhdGUgb3IgcmV0dXJuIHRoZSBjdXJyZW50IHZhbHVlLlxuICAgICAgdmFyIHNvdW5kO1xuICAgICAgaWYgKHR5cGVvZiByYXRlID09PSAnbnVtYmVyJykge1xuICAgICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBwbGF5YmFjayByYXRlIHdoZW4gY2FwYWJsZS5cbiAgICAgICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgICAgZXZlbnQ6ICdyYXRlJyxcbiAgICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYucmF0ZS5hcHBseShzZWxmLCBhcmdzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2V0IHRoZSBncm91cCByYXRlLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHNlbGYuX3JhdGUgPSByYXRlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gVXBkYXRlIG9uZSBvciBhbGwgdm9sdW1lcy5cbiAgICAgICAgaWQgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICAgIGZvciAodmFyIGk9MDsgaTxpZC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRbaV0pO1xuXG4gICAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgICAvLyBLZWVwIHRyYWNrIG9mIG91ciBwb3NpdGlvbiB3aGVuIHRoZSByYXRlIGNoYW5nZWQgYW5kIHVwZGF0ZSB0aGUgcGxheWJhY2tcbiAgICAgICAgICAgIC8vIHN0YXJ0IHBvc2l0aW9uIHNvIHdlIGNhbiBwcm9wZXJseSBhZGp1c3QgdGhlIHNlZWsgcG9zaXRpb24gZm9yIHRpbWUgZWxhcHNlZC5cbiAgICAgICAgICAgIGlmIChzZWxmLnBsYXlpbmcoaWRbaV0pKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IHNlbGYuc2VlayhpZFtpXSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBzZWxmLl93ZWJBdWRpbyA/IEhvd2xlci5jdHguY3VycmVudFRpbWUgOiBzb3VuZC5fcGxheVN0YXJ0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgc291bmQuX3JhdGUgPSByYXRlO1xuXG4gICAgICAgICAgICAvLyBDaGFuZ2UgdGhlIHBsYXliYWNrIHJhdGUuXG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUgJiYgc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5wbGF5YmFja1JhdGUuc2V0VmFsdWVBdFRpbWUocmF0ZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnBsYXliYWNrUmF0ZSA9IHJhdGU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFJlc2V0IHRoZSB0aW1lcnMuXG4gICAgICAgICAgICB2YXIgc2VlayA9IHNlbGYuc2VlayhpZFtpXSk7XG4gICAgICAgICAgICB2YXIgZHVyYXRpb24gPSAoKHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVsxXSkgLyAxMDAwKSAtIHNlZWs7XG4gICAgICAgICAgICB2YXIgdGltZW91dCA9IChkdXJhdGlvbiAqIDEwMDApIC8gTWF0aC5hYnMoc291bmQuX3JhdGUpO1xuXG4gICAgICAgICAgICAvLyBTdGFydCBhIG5ldyBlbmQgdGltZXIgaWYgc291bmQgaXMgYWxyZWFkeSBwbGF5aW5nLlxuICAgICAgICAgICAgaWYgKHNlbGYuX2VuZFRpbWVyc1tpZFtpXV0gfHwgIXNvdW5kLl9wYXVzZWQpIHtcbiAgICAgICAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZFtpXSk7XG4gICAgICAgICAgICAgIHNlbGYuX2VuZFRpbWVyc1tpZFtpXV0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VsZi5fZW1pdCgncmF0ZScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZCk7XG4gICAgICAgIHJldHVybiBzb3VuZCA/IHNvdW5kLl9yYXRlIDogc2VsZi5fcmF0ZTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldC9zZXQgdGhlIHNlZWsgcG9zaXRpb24gb2YgYSBzb3VuZC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgc2VlaygpIC0+IFJldHVybnMgdGhlIGZpcnN0IHNvdW5kIG5vZGUncyBjdXJyZW50IHNlZWsgcG9zaXRpb24uXG4gICAgICogICBzZWVrKGlkKSAtPiBSZXR1cm5zIHRoZSBzb3VuZCBpZCdzIGN1cnJlbnQgc2VlayBwb3NpdGlvbi5cbiAgICAgKiAgIHNlZWsoc2VlaykgLT4gU2V0cyB0aGUgc2VlayBwb3NpdGlvbiBvZiB0aGUgZmlyc3Qgc291bmQgbm9kZS5cbiAgICAgKiAgIHNlZWsoc2VlaywgaWQpIC0+IFNldHMgdGhlIHNlZWsgcG9zaXRpb24gb2YgcGFzc2VkIHNvdW5kIGlkLlxuICAgICAqIEByZXR1cm4ge0hvd2wvTnVtYmVyfSBSZXR1cm5zIHNlbGYgb3IgdGhlIGN1cnJlbnQgc2VlayBwb3NpdGlvbi5cbiAgICAgKi9cbiAgICBzZWVrOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgdmFyIHNlZWssIGlkO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gV2Ugd2lsbCBzaW1wbHkgcmV0dXJuIHRoZSBjdXJyZW50IHBvc2l0aW9uIG9mIHRoZSBmaXJzdCBub2RlLlxuICAgICAgICBpZiAoc2VsZi5fc291bmRzLmxlbmd0aCkge1xuICAgICAgICAgIGlkID0gc2VsZi5fc291bmRzWzBdLl9pZDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgc2VlayBwb3NpdGlvbi5cbiAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKCk7XG4gICAgICAgIHZhciBpbmRleCA9IGlkcy5pbmRleE9mKGFyZ3NbMF0pO1xuICAgICAgICBpZiAoaW5kZXggPj0gMCkge1xuICAgICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1swXSwgMTApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGgpIHtcbiAgICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICAgICAgc2VlayA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgc2VlayA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiB0aGVyZSBpcyBubyBJRCwgYmFpbCBvdXQuXG4gICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gMDtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBzZWVrIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmICh0eXBlb2Ygc2VlayA9PT0gJ251bWJlcicgJiYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykpIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdzZWVrJyxcbiAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5zZWVrLmFwcGx5KHNlbGYsIGFyZ3MpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBzZWVrID09PSAnbnVtYmVyJyAmJiBzZWVrID49IDApIHtcbiAgICAgICAgICAvLyBQYXVzZSB0aGUgc291bmQgYW5kIHVwZGF0ZSBwb3NpdGlvbiBmb3IgcmVzdGFydGluZyBwbGF5YmFjay5cbiAgICAgICAgICB2YXIgcGxheWluZyA9IHNlbGYucGxheWluZyhpZCk7XG4gICAgICAgICAgaWYgKHBsYXlpbmcpIHtcbiAgICAgICAgICAgIHNlbGYucGF1c2UoaWQsIHRydWUpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIE1vdmUgdGhlIHBvc2l0aW9uIG9mIHRoZSB0cmFjayBhbmQgY2FuY2VsIHRpbWVyLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc2VlaztcbiAgICAgICAgICBzb3VuZC5fZW5kZWQgPSBmYWxzZTtcbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKGlkKTtcblxuICAgICAgICAgIC8vIFVwZGF0ZSB0aGUgc2VlayBwb3NpdGlvbiBmb3IgSFRNTDUgQXVkaW8uXG4gICAgICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhaXNOYU4oc291bmQuX25vZGUuZHVyYXRpb24pKSB7XG4gICAgICAgICAgICBzb3VuZC5fbm9kZS5jdXJyZW50VGltZSA9IHNlZWs7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gU2VlayBhbmQgZW1pdCB3aGVuIHJlYWR5LlxuICAgICAgICAgIHZhciBzZWVrQW5kRW1pdCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgLy8gUmVzdGFydCB0aGUgcGxheWJhY2sgaWYgdGhlIHNvdW5kIHdhcyBwbGF5aW5nLlxuICAgICAgICAgICAgaWYgKHBsYXlpbmcpIHtcbiAgICAgICAgICAgICAgc2VsZi5wbGF5KGlkLCB0cnVlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VsZi5fZW1pdCgnc2VlaycsIGlkKTtcbiAgICAgICAgICB9O1xuXG4gICAgICAgICAgLy8gV2FpdCBmb3IgdGhlIHBsYXkgbG9jayB0byBiZSB1bnNldCBiZWZvcmUgZW1pdHRpbmcgKEhUTUw1IEF1ZGlvKS5cbiAgICAgICAgICBpZiAocGxheWluZyAmJiAhc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIHZhciBlbWl0U2VlayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICBpZiAoIXNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgICAgICAgICAgc2Vla0FuZEVtaXQoKTtcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGVtaXRTZWVrLCAwKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoZW1pdFNlZWssIDApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzZWVrQW5kRW1pdCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIHZhciByZWFsVGltZSA9IHNlbGYucGxheWluZyhpZCkgPyBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lIC0gc291bmQuX3BsYXlTdGFydCA6IDA7XG4gICAgICAgICAgICB2YXIgcmF0ZVNlZWsgPSBzb3VuZC5fcmF0ZVNlZWsgPyBzb3VuZC5fcmF0ZVNlZWsgLSBzb3VuZC5fc2VlayA6IDA7XG4gICAgICAgICAgICByZXR1cm4gc291bmQuX3NlZWsgKyAocmF0ZVNlZWsgKyByZWFsVGltZSAqIE1hdGguYWJzKHNvdW5kLl9yYXRlKSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBzb3VuZC5fbm9kZS5jdXJyZW50VGltZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENoZWNrIGlmIGEgc3BlY2lmaWMgc291bmQgaXMgY3VycmVudGx5IHBsYXlpbmcgb3Igbm90IChpZiBpZCBpcyBwcm92aWRlZCksIG9yIGNoZWNrIGlmIGF0IGxlYXN0IG9uZSBvZiB0aGUgc291bmRzIGluIHRoZSBncm91cCBpcyBwbGF5aW5nIG9yIG5vdC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICBpZCBUaGUgc291bmQgaWQgdG8gY2hlY2suIElmIG5vbmUgaXMgcGFzc2VkLCB0aGUgd2hvbGUgc291bmQgZ3JvdXAgaXMgY2hlY2tlZC5cbiAgICAgKiBAcmV0dXJuIHtCb29sZWFufSBUcnVlIGlmIHBsYXlpbmcgYW5kIGZhbHNlIGlmIG5vdC5cbiAgICAgKi9cbiAgICBwbGF5aW5nOiBmdW5jdGlvbihpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBDaGVjayB0aGUgcGFzc2VkIHNvdW5kIElEIChpZiBhbnkpLlxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gIXNvdW5kLl9wYXVzZWQgOiBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgLy8gT3RoZXJ3aXNlLCBsb29wIHRocm91Z2ggYWxsIHNvdW5kcyBhbmQgY2hlY2sgaWYgYW55IGFyZSBwbGF5aW5nLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX3NvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoIXNlbGYuX3NvdW5kc1tpXS5fcGF1c2VkKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgdGhlIGR1cmF0aW9uIG9mIHRoaXMgc291bmQuIFBhc3NpbmcgYSBzb3VuZCBpZCB3aWxsIHJldHVybiB0aGUgc3ByaXRlIGR1cmF0aW9uLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIGlkIHRvIGNoZWNrLiBJZiBub25lIGlzIHBhc3NlZCwgcmV0dXJuIGZ1bGwgc291cmNlIGR1cmF0aW9uLlxuICAgICAqIEByZXR1cm4ge051bWJlcn0gQXVkaW8gZHVyYXRpb24gaW4gc2Vjb25kcy5cbiAgICAgKi9cbiAgICBkdXJhdGlvbjogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBkdXJhdGlvbiA9IHNlbGYuX2R1cmF0aW9uO1xuXG4gICAgICAvLyBJZiB3ZSBwYXNzIGFuIElELCBnZXQgdGhlIHNvdW5kIGFuZCByZXR1cm4gdGhlIHNwcml0ZSBsZW5ndGguXG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgIGR1cmF0aW9uID0gc2VsZi5fc3ByaXRlW3NvdW5kLl9zcHJpdGVdWzFdIC8gMTAwMDtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGR1cmF0aW9uO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm5zIHRoZSBjdXJyZW50IGxvYWRlZCBzdGF0ZSBvZiB0aGlzIEhvd2wuXG4gICAgICogQHJldHVybiB7U3RyaW5nfSAndW5sb2FkZWQnLCAnbG9hZGluZycsICdsb2FkZWQnXG4gICAgICovXG4gICAgc3RhdGU6IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuX3N0YXRlO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBVbmxvYWQgYW5kIGRlc3Ryb3kgdGhlIGN1cnJlbnQgSG93bCBvYmplY3QuXG4gICAgICogVGhpcyB3aWxsIGltbWVkaWF0ZWx5IHN0b3AgYWxsIHNvdW5kIGluc3RhbmNlcyBhdHRhY2hlZCB0byB0aGlzIGdyb3VwLlxuICAgICAqL1xuICAgIHVubG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIFN0b3AgcGxheWluZyBhbnkgYWN0aXZlIHNvdW5kcy5cbiAgICAgIHZhciBzb3VuZHMgPSBzZWxmLl9zb3VuZHM7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8c291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIFN0b3AgdGhlIHNvdW5kIGlmIGl0IGlzIGN1cnJlbnRseSBwbGF5aW5nLlxuICAgICAgICBpZiAoIXNvdW5kc1tpXS5fcGF1c2VkKSB7XG4gICAgICAgICAgc2VsZi5zdG9wKHNvdW5kc1tpXS5faWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUmVtb3ZlIHRoZSBzb3VyY2Ugb3IgZGlzY29ubmVjdC5cbiAgICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIC8vIFNldCB0aGUgc291cmNlIHRvIDAtc2Vjb25kIHNpbGVuY2UgdG8gc3RvcCBhbnkgZG93bmxvYWRpbmcgKGV4Y2VwdCBpbiBJRSkuXG4gICAgICAgICAgc2VsZi5fY2xlYXJTb3VuZChzb3VuZHNbaV0uX25vZGUpO1xuXG4gICAgICAgICAgLy8gUmVtb3ZlIGFueSBldmVudCBsaXN0ZW5lcnMuXG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2Vycm9yJywgc291bmRzW2ldLl9lcnJvckZuLCBmYWxzZSk7XG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoSG93bGVyLl9jYW5QbGF5RXZlbnQsIHNvdW5kc1tpXS5fbG9hZEZuLCBmYWxzZSk7XG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc291bmRzW2ldLl9lbmRGbiwgZmFsc2UpO1xuXG4gICAgICAgICAgLy8gUmVsZWFzZSB0aGUgQXVkaW8gb2JqZWN0IGJhY2sgdG8gdGhlIHBvb2wuXG4gICAgICAgICAgSG93bGVyLl9yZWxlYXNlSHRtbDVBdWRpbyhzb3VuZHNbaV0uX25vZGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRW1wdHkgb3V0IGFsbCBvZiB0aGUgbm9kZXMuXG4gICAgICAgIGRlbGV0ZSBzb3VuZHNbaV0uX25vZGU7XG5cbiAgICAgICAgLy8gTWFrZSBzdXJlIGFsbCB0aW1lcnMgYXJlIGNsZWFyZWQgb3V0LlxuICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kc1tpXS5faWQpO1xuICAgICAgfVxuXG4gICAgICAvLyBSZW1vdmUgdGhlIHJlZmVyZW5jZXMgaW4gdGhlIGdsb2JhbCBIb3dsZXIgb2JqZWN0LlxuICAgICAgdmFyIGluZGV4ID0gSG93bGVyLl9ob3dscy5pbmRleE9mKHNlbGYpO1xuICAgICAgaWYgKGluZGV4ID49IDApIHtcbiAgICAgICAgSG93bGVyLl9ob3dscy5zcGxpY2UoaW5kZXgsIDEpO1xuICAgICAgfVxuXG4gICAgICAvLyBEZWxldGUgdGhpcyBzb3VuZCBmcm9tIHRoZSBjYWNoZSAoaWYgbm8gb3RoZXIgSG93bCBpcyB1c2luZyBpdCkuXG4gICAgICB2YXIgcmVtQ2FjaGUgPSB0cnVlO1xuICAgICAgZm9yIChpPTA7IGk8SG93bGVyLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoSG93bGVyLl9ob3dsc1tpXS5fc3JjID09PSBzZWxmLl9zcmMgfHwgc2VsZi5fc3JjLmluZGV4T2YoSG93bGVyLl9ob3dsc1tpXS5fc3JjKSA+PSAwKSB7XG4gICAgICAgICAgcmVtQ2FjaGUgPSBmYWxzZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoY2FjaGUgJiYgcmVtQ2FjaGUpIHtcbiAgICAgICAgZGVsZXRlIGNhY2hlW3NlbGYuX3NyY107XG4gICAgICB9XG5cbiAgICAgIC8vIENsZWFyIGdsb2JhbCBlcnJvcnMuXG4gICAgICBIb3dsZXIubm9BdWRpbyA9IGZhbHNlO1xuXG4gICAgICAvLyBDbGVhciBvdXQgYHNlbGZgLlxuICAgICAgc2VsZi5fc3RhdGUgPSAndW5sb2FkZWQnO1xuICAgICAgc2VsZi5fc291bmRzID0gW107XG4gICAgICBzZWxmID0gbnVsbDtcblxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExpc3RlbiB0byBhIGN1c3RvbSBldmVudC5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9ICAgZXZlbnQgRXZlbnQgbmFtZS5cbiAgICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gZm4gICAgTGlzdGVuZXIgdG8gY2FsbC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICAgaWQgICAgKG9wdGlvbmFsKSBPbmx5IGxpc3RlbiB0byBldmVudHMgZm9yIHRoaXMgc291bmQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIG9uY2UgIChJTlRFUk5BTCkgTWFya3MgZXZlbnQgdG8gZmlyZSBvbmx5IG9uY2UuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBvbjogZnVuY3Rpb24oZXZlbnQsIGZuLCBpZCwgb25jZSkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGV2ZW50cyA9IHNlbGZbJ19vbicgKyBldmVudF07XG5cbiAgICAgIGlmICh0eXBlb2YgZm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZXZlbnRzLnB1c2gob25jZSA/IHtpZDogaWQsIGZuOiBmbiwgb25jZTogb25jZX0gOiB7aWQ6IGlkLCBmbjogZm59KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJlbW92ZSBhIGN1c3RvbSBldmVudC4gQ2FsbCB3aXRob3V0IHBhcmFtZXRlcnMgdG8gcmVtb3ZlIGFsbCBldmVudHMuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIHJlbW92ZS4gTGVhdmUgZW1wdHkgdG8gcmVtb3ZlIGFsbC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICAgaWQgICAgKG9wdGlvbmFsKSBPbmx5IHJlbW92ZSBldmVudHMgZm9yIHRoaXMgc291bmQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBvZmY6IGZ1bmN0aW9uKGV2ZW50LCBmbiwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuICAgICAgdmFyIGkgPSAwO1xuXG4gICAgICAvLyBBbGxvdyBwYXNzaW5nIGp1c3QgYW4gZXZlbnQgYW5kIElELlxuICAgICAgaWYgKHR5cGVvZiBmbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgaWQgPSBmbjtcbiAgICAgICAgZm4gPSBudWxsO1xuICAgICAgfVxuXG4gICAgICBpZiAoZm4gfHwgaWQpIHtcbiAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGV2ZW50IHN0b3JlIGFuZCByZW1vdmUgdGhlIHBhc3NlZCBmdW5jdGlvbi5cbiAgICAgICAgZm9yIChpPTA7IGk8ZXZlbnRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgdmFyIGlzSWQgPSAoaWQgPT09IGV2ZW50c1tpXS5pZCk7XG4gICAgICAgICAgaWYgKGZuID09PSBldmVudHNbaV0uZm4gJiYgaXNJZCB8fCAhZm4gJiYgaXNJZCkge1xuICAgICAgICAgICAgZXZlbnRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChldmVudCkge1xuICAgICAgICAvLyBDbGVhciBvdXQgYWxsIGV2ZW50cyBvZiB0aGlzIHR5cGUuXG4gICAgICAgIHNlbGZbJ19vbicgKyBldmVudF0gPSBbXTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENsZWFyIG91dCBhbGwgZXZlbnRzIG9mIGV2ZXJ5IHR5cGUuXG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMoc2VsZik7XG4gICAgICAgIGZvciAoaT0wOyBpPGtleXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoKGtleXNbaV0uaW5kZXhPZignX29uJykgPT09IDApICYmIEFycmF5LmlzQXJyYXkoc2VsZltrZXlzW2ldXSkpIHtcbiAgICAgICAgICAgIHNlbGZba2V5c1tpXV0gPSBbXTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExpc3RlbiB0byBhIGN1c3RvbSBldmVudCBhbmQgcmVtb3ZlIGl0IG9uY2UgZmlyZWQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIGNhbGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIGlkICAgIChvcHRpb25hbCkgT25seSBsaXN0ZW4gdG8gZXZlbnRzIGZvciB0aGlzIHNvdW5kLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgb25jZTogZnVuY3Rpb24oZXZlbnQsIGZuLCBpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBTZXR1cCB0aGUgZXZlbnQgbGlzdGVuZXIuXG4gICAgICBzZWxmLm9uKGV2ZW50LCBmbiwgaWQsIDEpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogRW1pdCBhbGwgZXZlbnRzIG9mIGEgc3BlY2lmaWMgdHlwZSBhbmQgcGFzcyB0aGUgc291bmQgaWQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSBldmVudCBFdmVudCBuYW1lLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICAgU291bmQgSUQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBtc2cgICBNZXNzYWdlIHRvIGdvIHdpdGggZXZlbnQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfZW1pdDogZnVuY3Rpb24oZXZlbnQsIGlkLCBtc2cpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuXG4gICAgICAvLyBMb29wIHRocm91Z2ggZXZlbnQgc3RvcmUgYW5kIGZpcmUgYWxsIGZ1bmN0aW9ucy5cbiAgICAgIGZvciAodmFyIGk9ZXZlbnRzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgLy8gT25seSBmaXJlIHRoZSBsaXN0ZW5lciBpZiB0aGUgY29ycmVjdCBJRCBpcyB1c2VkLlxuICAgICAgICBpZiAoIWV2ZW50c1tpXS5pZCB8fCBldmVudHNbaV0uaWQgPT09IGlkIHx8IGV2ZW50ID09PSAnbG9hZCcpIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKGZuKSB7XG4gICAgICAgICAgICBmbi5jYWxsKHRoaXMsIGlkLCBtc2cpO1xuICAgICAgICAgIH0uYmluZChzZWxmLCBldmVudHNbaV0uZm4pLCAwKTtcblxuICAgICAgICAgIC8vIElmIHRoaXMgZXZlbnQgd2FzIHNldHVwIHdpdGggYG9uY2VgLCByZW1vdmUgaXQuXG4gICAgICAgICAgaWYgKGV2ZW50c1tpXS5vbmNlKSB7XG4gICAgICAgICAgICBzZWxmLm9mZihldmVudCwgZXZlbnRzW2ldLmZuLCBldmVudHNbaV0uaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBQYXNzIHRoZSBldmVudCB0eXBlIGludG8gbG9hZCBxdWV1ZSBzbyB0aGF0IGl0IGNhbiBjb250aW51ZSBzdGVwcGluZy5cbiAgICAgIHNlbGYuX2xvYWRRdWV1ZShldmVudCk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBRdWV1ZSBvZiBhY3Rpb25zIGluaXRpYXRlZCBiZWZvcmUgdGhlIHNvdW5kIGhhcyBsb2FkZWQuXG4gICAgICogVGhlc2Ugd2lsbCBiZSBjYWxsZWQgaW4gc2VxdWVuY2UsIHdpdGggdGhlIG5leHQgb25seSBmaXJpbmdcbiAgICAgKiBhZnRlciB0aGUgcHJldmlvdXMgaGFzIGZpbmlzaGVkIGV4ZWN1dGluZyAoZXZlbiBpZiBhc3luYyBsaWtlIHBsYXkpLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2xvYWRRdWV1ZTogZnVuY3Rpb24oZXZlbnQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKHNlbGYuX3F1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgICAgdmFyIHRhc2sgPSBzZWxmLl9xdWV1ZVswXTtcblxuICAgICAgICAvLyBSZW1vdmUgdGhpcyB0YXNrIGlmIGEgbWF0Y2hpbmcgZXZlbnQgd2FzIHBhc3NlZC5cbiAgICAgICAgaWYgKHRhc2suZXZlbnQgPT09IGV2ZW50KSB7XG4gICAgICAgICAgc2VsZi5fcXVldWUuc2hpZnQoKTtcbiAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJ1biB0aGUgdGFzayBpZiBubyBldmVudCB0eXBlIGlzIHBhc3NlZC5cbiAgICAgICAgaWYgKCFldmVudCkge1xuICAgICAgICAgIHRhc2suYWN0aW9uKCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEZpcmVkIHdoZW4gcGxheWJhY2sgZW5kcyBhdCB0aGUgZW5kIG9mIHRoZSBkdXJhdGlvbi5cbiAgICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgVGhlIHNvdW5kIG9iamVjdCB0byB3b3JrIHdpdGguXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfZW5kZWQ6IGZ1bmN0aW9uKHNvdW5kKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgc3ByaXRlID0gc291bmQuX3Nwcml0ZTtcblxuICAgICAgLy8gSWYgd2UgYXJlIHVzaW5nIElFIGFuZCB0aGVyZSB3YXMgbmV0d29yayBsYXRlbmN5IHdlIG1heSBiZSBjbGlwcGluZ1xuICAgICAgLy8gYXVkaW8gYmVmb3JlIGl0IGNvbXBsZXRlcyBwbGF5aW5nLiBMZXRzIGNoZWNrIHRoZSBub2RlIHRvIG1ha2Ugc3VyZSBpdFxuICAgICAgLy8gYmVsaWV2ZXMgaXQgaGFzIGNvbXBsZXRlZCwgYmVmb3JlIGVuZGluZyB0aGUgcGxheWJhY2suXG4gICAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmICFzb3VuZC5fbm9kZS5wYXVzZWQgJiYgIXNvdW5kLl9ub2RlLmVuZGVkICYmIHNvdW5kLl9ub2RlLmN1cnJlbnRUaW1lIDwgc291bmQuX3N0b3ApIHtcbiAgICAgICAgc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgMTAwKTtcbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIFNob3VsZCB0aGlzIHNvdW5kIGxvb3A/XG4gICAgICB2YXIgbG9vcCA9ICEhKHNvdW5kLl9sb29wIHx8IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzJdKTtcblxuICAgICAgLy8gRmlyZSB0aGUgZW5kZWQgZXZlbnQuXG4gICAgICBzZWxmLl9lbWl0KCdlbmQnLCBzb3VuZC5faWQpO1xuXG4gICAgICAvLyBSZXN0YXJ0IHRoZSBwbGF5YmFjayBmb3IgSFRNTDUgQXVkaW8gbG9vcC5cbiAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgbG9vcCkge1xuICAgICAgICBzZWxmLnN0b3Aoc291bmQuX2lkLCB0cnVlKS5wbGF5KHNvdW5kLl9pZCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFJlc3RhcnQgdGhpcyB0aW1lciBpZiBvbiBhIFdlYiBBdWRpbyBsb29wLlxuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIGxvb3ApIHtcbiAgICAgICAgc2VsZi5fZW1pdCgncGxheScsIHNvdW5kLl9pZCk7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICAgIHZhciB0aW1lb3V0ID0gKChzb3VuZC5fc3RvcCAtIHNvdW5kLl9zdGFydCkgKiAxMDAwKSAvIE1hdGguYWJzKHNvdW5kLl9yYXRlKTtcbiAgICAgICAgc2VsZi5fZW5kVGltZXJzW3NvdW5kLl9pZF0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgIH1cblxuICAgICAgLy8gTWFyayB0aGUgbm9kZSBhcyBwYXVzZWQuXG4gICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgIWxvb3ApIHtcbiAgICAgICAgc291bmQuX3BhdXNlZCA9IHRydWU7XG4gICAgICAgIHNvdW5kLl9lbmRlZCA9IHRydWU7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgIHNlbGYuX2NsZWFyVGltZXIoc291bmQuX2lkKTtcblxuICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuXG4gICAgICAgIC8vIEF0dGVtcHQgdG8gYXV0by1zdXNwZW5kIEF1ZGlvQ29udGV4dCBpZiBubyBzb3VuZHMgYXJlIHN0aWxsIHBsYXlpbmcuXG4gICAgICAgIEhvd2xlci5fYXV0b1N1c3BlbmQoKTtcbiAgICAgIH1cblxuICAgICAgLy8gV2hlbiB1c2luZyBhIHNwcml0ZSwgZW5kIHRoZSB0cmFjay5cbiAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgIWxvb3ApIHtcbiAgICAgICAgc2VsZi5zdG9wKHNvdW5kLl9pZCwgdHJ1ZSk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDbGVhciB0aGUgZW5kIHRpbWVyIGZvciBhIHNvdW5kIHBsYXliYWNrLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElELlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2NsZWFyVGltZXI6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIGlmIChzZWxmLl9lbmRUaW1lcnNbaWRdKSB7XG4gICAgICAgIC8vIENsZWFyIHRoZSB0aW1lb3V0IG9yIHJlbW92ZSB0aGUgZW5kZWQgbGlzdGVuZXIuXG4gICAgICAgIGlmICh0eXBlb2Ygc2VsZi5fZW5kVGltZXJzW2lkXSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9lbmRUaW1lcnNbaWRdKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgICAgIGlmIChzb3VuZCAmJiBzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbaWRdLCBmYWxzZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgZGVsZXRlIHNlbGYuX2VuZFRpbWVyc1tpZF07XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gdGhlIHNvdW5kIGlkZW50aWZpZWQgYnkgdGhpcyBJRCwgb3IgcmV0dXJuIG51bGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBTb3VuZCBJRFxuICAgICAqIEByZXR1cm4ge09iamVjdH0gICAgU291bmQgb2JqZWN0IG9yIG51bGwuXG4gICAgICovXG4gICAgX3NvdW5kQnlJZDogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGZpbmQgdGhlIG9uZSB3aXRoIHRoaXMgSUQuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChpZCA9PT0gc2VsZi5fc291bmRzW2ldLl9pZCkge1xuICAgICAgICAgIHJldHVybiBzZWxmLl9zb3VuZHNbaV07XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJldHVybiBhbiBpbmFjdGl2ZSBzb3VuZCBmcm9tIHRoZSBwb29sIG9yIGNyZWF0ZSBhIG5ldyBvbmUuXG4gICAgICogQHJldHVybiB7U291bmR9IFNvdW5kIHBsYXliYWNrIG9iamVjdC5cbiAgICAgKi9cbiAgICBfaW5hY3RpdmVTb3VuZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIHNlbGYuX2RyYWluKCk7XG5cbiAgICAgIC8vIEZpbmQgdGhlIGZpcnN0IGluYWN0aXZlIG5vZGUgdG8gcmVjeWNsZS5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICByZXR1cm4gc2VsZi5fc291bmRzW2ldLnJlc2V0KCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaW5hY3RpdmUgbm9kZSB3YXMgZm91bmQsIGNyZWF0ZSBhIG5ldyBvbmUuXG4gICAgICByZXR1cm4gbmV3IFNvdW5kKHNlbGYpO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBEcmFpbiBleGNlc3MgaW5hY3RpdmUgc291bmRzIGZyb20gdGhlIHBvb2wuXG4gICAgICovXG4gICAgX2RyYWluOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBsaW1pdCA9IHNlbGYuX3Bvb2w7XG4gICAgICB2YXIgY250ID0gMDtcbiAgICAgIHZhciBpID0gMDtcblxuICAgICAgLy8gSWYgdGhlcmUgYXJlIGxlc3Mgc291bmRzIHRoYW4gdGhlIG1heCBwb29sIHNpemUsIHdlIGFyZSBkb25lLlxuICAgICAgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGggPCBsaW1pdCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIENvdW50IHRoZSBudW1iZXIgb2YgaW5hY3RpdmUgc291bmRzLlxuICAgICAgZm9yIChpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX2VuZGVkKSB7XG4gICAgICAgICAgY250Kys7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gUmVtb3ZlIGV4Y2VzcyBpbmFjdGl2ZSBzb3VuZHMsIGdvaW5nIGluIHJldmVyc2Ugb3JkZXIuXG4gICAgICBmb3IgKGk9c2VsZi5fc291bmRzLmxlbmd0aCAtIDE7IGk+PTA7IGktLSkge1xuICAgICAgICBpZiAoY250IDw9IGxpbWl0KSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICAvLyBEaXNjb25uZWN0IHRoZSBhdWRpbyBzb3VyY2Ugd2hlbiB1c2luZyBXZWIgQXVkaW8uXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNlbGYuX3NvdW5kc1tpXS5fbm9kZSkge1xuICAgICAgICAgICAgc2VsZi5fc291bmRzW2ldLl9ub2RlLmRpc2Nvbm5lY3QoMCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gUmVtb3ZlIHNvdW5kcyB1bnRpbCB3ZSBoYXZlIHRoZSBwb29sIHNpemUuXG4gICAgICAgICAgc2VsZi5fc291bmRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjbnQtLTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgYWxsIElEJ3MgZnJvbSB0aGUgc291bmRzIHBvb2wuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBPbmx5IHJldHVybiBvbmUgSUQgaWYgb25lIGlzIHBhc3NlZC5cbiAgICAgKiBAcmV0dXJuIHtBcnJheX0gICAgQXJyYXkgb2YgSURzLlxuICAgICAqL1xuICAgIF9nZXRTb3VuZElkczogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgdmFyIGlkcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWRzLnB1c2goc2VsZi5fc291bmRzW2ldLl9pZCk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaWRzO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIFtpZF07XG4gICAgICB9XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExvYWQgdGhlIHNvdW5kIGJhY2sgaW50byB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgVGhlIHNvdW5kIG9iamVjdCB0byB3b3JrIHdpdGguXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfcmVmcmVzaEJ1ZmZlcjogZnVuY3Rpb24oc291bmQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdGhlIGJ1ZmZlciBzb3VyY2UgZm9yIHBsYXliYWNrLlxuICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlID0gSG93bGVyLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5idWZmZXIgPSBjYWNoZVtzZWxmLl9zcmNdO1xuXG4gICAgICAvLyBDb25uZWN0IHRvIHRoZSBjb3JyZWN0IG5vZGUuXG4gICAgICBpZiAoc291bmQuX3Bhbm5lcikge1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UuY29ubmVjdChzb3VuZC5fcGFubmVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5jb25uZWN0KHNvdW5kLl9ub2RlKTtcbiAgICAgIH1cblxuICAgICAgLy8gU2V0dXAgbG9vcGluZyBhbmQgcGxheWJhY2sgcmF0ZS5cbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5sb29wID0gc291bmQuX2xvb3A7XG4gICAgICBpZiAoc291bmQuX2xvb3ApIHtcbiAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BTdGFydCA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcEVuZCA9IHNvdW5kLl9zdG9wIHx8IDA7XG4gICAgICB9XG4gICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UucGxheWJhY2tSYXRlLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9yYXRlLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFByZXZlbnQgbWVtb3J5IGxlYWtzIGJ5IGNsZWFuaW5nIHVwIHRoZSBidWZmZXIgc291cmNlIGFmdGVyIHBsYXliYWNrLlxuICAgICAqIEBwYXJhbSAge09iamVjdH0gbm9kZSBTb3VuZCdzIGF1ZGlvIG5vZGUgY29udGFpbmluZyB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIF9jbGVhbkJ1ZmZlcjogZnVuY3Rpb24obm9kZSkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGlzSU9TID0gSG93bGVyLl9uYXZpZ2F0b3IgJiYgSG93bGVyLl9uYXZpZ2F0b3IudmVuZG9yLmluZGV4T2YoJ0FwcGxlJykgPj0gMDtcblxuICAgICAgaWYgKCFub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgaWYgKEhvd2xlci5fc2NyYXRjaEJ1ZmZlciAmJiBub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICBub2RlLmJ1ZmZlclNvdXJjZS5vbmVuZGVkID0gbnVsbDtcbiAgICAgICAgbm9kZS5idWZmZXJTb3VyY2UuZGlzY29ubmVjdCgwKTtcbiAgICAgICAgaWYgKGlzSU9TKSB7XG4gICAgICAgICAgdHJ5IHsgbm9kZS5idWZmZXJTb3VyY2UuYnVmZmVyID0gSG93bGVyLl9zY3JhdGNoQnVmZmVyOyB9IGNhdGNoKGUpIHt9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIG5vZGUuYnVmZmVyU291cmNlID0gbnVsbDtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFNldCB0aGUgc291cmNlIHRvIGEgMC1zZWNvbmQgc2lsZW5jZSB0byBzdG9wIGFueSBkb3dubG9hZGluZyAoZXhjZXB0IGluIElFKS5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG5vZGUgQXVkaW8gbm9kZSB0byBjbGVhci5cbiAgICAgKi9cbiAgICBfY2xlYXJTb3VuZDogZnVuY3Rpb24obm9kZSkge1xuICAgICAgdmFyIGNoZWNrSUUgPSAvTVNJRSB8VHJpZGVudFxcLy8udGVzdChIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci51c2VyQWdlbnQpO1xuICAgICAgaWYgKCFjaGVja0lFKSB7XG4gICAgICAgIG5vZGUuc3JjID0gJ2RhdGE6YXVkaW8vd2F2O2Jhc2U2NCxVa2xHUmlnQUFBQlhRVlpGWm0xMElCSUFBQUFCQUFFQVJLd0FBSWhZQVFBQ0FCQUFBQUJrWVhSaEFnQUFBQUVBJztcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLyoqIFNpbmdsZSBTb3VuZCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBTZXR1cCB0aGUgc291bmQgb2JqZWN0LCB3aGljaCBlYWNoIG5vZGUgYXR0YWNoZWQgdG8gYSBIb3dsIGdyb3VwIGlzIGNvbnRhaW5lZCBpbi5cbiAgICogQHBhcmFtIHtPYmplY3R9IGhvd2wgVGhlIEhvd2wgcGFyZW50IGdyb3VwLlxuICAgKi9cbiAgdmFyIFNvdW5kID0gZnVuY3Rpb24oaG93bCkge1xuICAgIHRoaXMuX3BhcmVudCA9IGhvd2w7XG4gICAgdGhpcy5pbml0KCk7XG4gIH07XG4gIFNvdW5kLnByb3RvdHlwZSA9IHtcbiAgICAvKipcbiAgICAgKiBJbml0aWFsaXplIGEgbmV3IFNvdW5kIG9iamVjdC5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICBpbml0OiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFNldHVwIHRoZSBkZWZhdWx0IHBhcmFtZXRlcnMuXG4gICAgICBzZWxmLl9tdXRlZCA9IHBhcmVudC5fbXV0ZWQ7XG4gICAgICBzZWxmLl9sb29wID0gcGFyZW50Ll9sb29wO1xuICAgICAgc2VsZi5fdm9sdW1lID0gcGFyZW50Ll92b2x1bWU7XG4gICAgICBzZWxmLl9yYXRlID0gcGFyZW50Ll9yYXRlO1xuICAgICAgc2VsZi5fc2VlayA9IDA7XG4gICAgICBzZWxmLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fZW5kZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fc3ByaXRlID0gJ19fZGVmYXVsdCc7XG5cbiAgICAgIC8vIEdlbmVyYXRlIGEgdW5pcXVlIElEIGZvciB0aGlzIHNvdW5kLlxuICAgICAgc2VsZi5faWQgPSArK0hvd2xlci5fY291bnRlcjtcblxuICAgICAgLy8gQWRkIGl0c2VsZiB0byB0aGUgcGFyZW50J3MgcG9vbC5cbiAgICAgIHBhcmVudC5fc291bmRzLnB1c2goc2VsZik7XG5cbiAgICAgIC8vIENyZWF0ZSB0aGUgbmV3IG5vZGUuXG4gICAgICBzZWxmLmNyZWF0ZSgpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ3JlYXRlIGFuZCBzZXR1cCBhIG5ldyBzb3VuZCBvYmplY3QsIHdoZXRoZXIgSFRNTDUgQXVkaW8gb3IgV2ViIEF1ZGlvLlxuICAgICAqIEByZXR1cm4ge1NvdW5kfVxuICAgICAqL1xuICAgIGNyZWF0ZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuICAgICAgdmFyIHZvbHVtZSA9IChIb3dsZXIuX211dGVkIHx8IHNlbGYuX211dGVkIHx8IHNlbGYuX3BhcmVudC5fbXV0ZWQpID8gMCA6IHNlbGYuX3ZvbHVtZTtcblxuICAgICAgaWYgKHBhcmVudC5fd2ViQXVkaW8pIHtcbiAgICAgICAgLy8gQ3JlYXRlIHRoZSBnYWluIG5vZGUgZm9yIGNvbnRyb2xsaW5nIHZvbHVtZSAodGhlIHNvdXJjZSB3aWxsIGNvbm5lY3QgdG8gdGhpcykuXG4gICAgICAgIHNlbGYuX25vZGUgPSAodHlwZW9mIEhvd2xlci5jdHguY3JlYXRlR2FpbiA9PT0gJ3VuZGVmaW5lZCcpID8gSG93bGVyLmN0eC5jcmVhdGVHYWluTm9kZSgpIDogSG93bGVyLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNlbGYuX25vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2x1bWUsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzZWxmLl9ub2RlLnBhdXNlZCA9IHRydWU7XG4gICAgICAgIHNlbGYuX25vZGUuY29ubmVjdChIb3dsZXIubWFzdGVyR2Fpbik7XG4gICAgICB9IGVsc2UgaWYgKCFIb3dsZXIubm9BdWRpbykge1xuICAgICAgICAvLyBHZXQgYW4gdW5sb2NrZWQgQXVkaW8gb2JqZWN0IGZyb20gdGhlIHBvb2wuXG4gICAgICAgIHNlbGYuX25vZGUgPSBIb3dsZXIuX29idGFpbkh0bWw1QXVkaW8oKTtcblxuICAgICAgICAvLyBMaXN0ZW4gZm9yIGVycm9ycyAoaHR0cDovL2Rldi53My5vcmcvaHRtbDUvc3BlYy1hdXRob3Itdmlldy9zcGVjLmh0bWwjbWVkaWFlcnJvcikuXG4gICAgICAgIHNlbGYuX2Vycm9yRm4gPSBzZWxmLl9lcnJvckxpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcignZXJyb3InLCBzZWxmLl9lcnJvckZuLCBmYWxzZSk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciAnY2FucGxheXRocm91Z2gnIGV2ZW50IHRvIGxldCB1cyBrbm93IHRoZSBzb3VuZCBpcyByZWFkeS5cbiAgICAgICAgc2VsZi5fbG9hZEZuID0gc2VsZi5fbG9hZExpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgc2VsZi5fbG9hZEZuLCBmYWxzZSk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciB0aGUgJ2VuZGVkJyBldmVudCBvbiB0aGUgc291bmQgdG8gYWNjb3VudCBmb3IgZWRnZS1jYXNlIHdoZXJlXG4gICAgICAgIC8vIGEgZmluaXRlIHNvdW5kIGhhcyBhIGR1cmF0aW9uIG9mIEluZmluaXR5LlxuICAgICAgICBzZWxmLl9lbmRGbiA9IHNlbGYuX2VuZExpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRGbiwgZmFsc2UpO1xuXG4gICAgICAgIC8vIFNldHVwIHRoZSBuZXcgYXVkaW8gbm9kZS5cbiAgICAgICAgc2VsZi5fbm9kZS5zcmMgPSBwYXJlbnQuX3NyYztcbiAgICAgICAgc2VsZi5fbm9kZS5wcmVsb2FkID0gcGFyZW50Ll9wcmVsb2FkID09PSB0cnVlID8gJ2F1dG8nIDogcGFyZW50Ll9wcmVsb2FkO1xuICAgICAgICBzZWxmLl9ub2RlLnZvbHVtZSA9IHZvbHVtZSAqIEhvd2xlci52b2x1bWUoKTtcblxuICAgICAgICAvLyBCZWdpbiBsb2FkaW5nIHRoZSBzb3VyY2UuXG4gICAgICAgIHNlbGYuX25vZGUubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUmVzZXQgdGhlIHBhcmFtZXRlcnMgb2YgdGhpcyBzb3VuZCB0byB0aGUgb3JpZ2luYWwgc3RhdGUgKGZvciByZWN5Y2xlKS5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICByZXNldDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBSZXNldCBhbGwgb2YgdGhlIHBhcmFtZXRlcnMgb2YgdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX211dGVkID0gcGFyZW50Ll9tdXRlZDtcbiAgICAgIHNlbGYuX2xvb3AgPSBwYXJlbnQuX2xvb3A7XG4gICAgICBzZWxmLl92b2x1bWUgPSBwYXJlbnQuX3ZvbHVtZTtcbiAgICAgIHNlbGYuX3JhdGUgPSBwYXJlbnQuX3JhdGU7XG4gICAgICBzZWxmLl9zZWVrID0gMDtcbiAgICAgIHNlbGYuX3JhdGVTZWVrID0gMDtcbiAgICAgIHNlbGYuX3BhdXNlZCA9IHRydWU7XG4gICAgICBzZWxmLl9lbmRlZCA9IHRydWU7XG4gICAgICBzZWxmLl9zcHJpdGUgPSAnX19kZWZhdWx0JztcblxuICAgICAgLy8gR2VuZXJhdGUgYSBuZXcgSUQgc28gdGhhdCBpdCBpc24ndCBjb25mdXNlZCB3aXRoIHRoZSBwcmV2aW91cyBzb3VuZC5cbiAgICAgIHNlbGYuX2lkID0gKytIb3dsZXIuX2NvdW50ZXI7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBIVE1MNSBBdWRpbyBlcnJvciBsaXN0ZW5lciBjYWxsYmFjay5cbiAgICAgKi9cbiAgICBfZXJyb3JMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIEZpcmUgYW4gZXJyb3IgZXZlbnQgYW5kIHBhc3MgYmFjayB0aGUgY29kZS5cbiAgICAgIHNlbGYuX3BhcmVudC5fZW1pdCgnbG9hZGVycm9yJywgc2VsZi5faWQsIHNlbGYuX25vZGUuZXJyb3IgPyBzZWxmLl9ub2RlLmVycm9yLmNvZGUgOiAwKTtcblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlcnJvcicsIHNlbGYuX2Vycm9yRm4sIGZhbHNlKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gY2FucGxheXRocm91Z2ggbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2xvYWRMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBSb3VuZCB1cCB0aGUgZHVyYXRpb24gdG8gYWNjb3VudCBmb3IgdGhlIGxvd2VyIHByZWNpc2lvbiBpbiBIVE1MNSBBdWRpby5cbiAgICAgIHBhcmVudC5fZHVyYXRpb24gPSBNYXRoLmNlaWwoc2VsZi5fbm9kZS5kdXJhdGlvbiAqIDEwKSAvIDEwO1xuXG4gICAgICAvLyBTZXR1cCBhIHNwcml0ZSBpZiBub25lIGlzIGRlZmluZWQuXG4gICAgICBpZiAoT2JqZWN0LmtleXMocGFyZW50Ll9zcHJpdGUpLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBwYXJlbnQuX3Nwcml0ZSA9IHtfX2RlZmF1bHQ6IFswLCBwYXJlbnQuX2R1cmF0aW9uICogMTAwMF19O1xuICAgICAgfVxuXG4gICAgICBpZiAocGFyZW50Ll9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgICAgcGFyZW50Ll9zdGF0ZSA9ICdsb2FkZWQnO1xuICAgICAgICBwYXJlbnQuX2VtaXQoJ2xvYWQnKTtcbiAgICAgICAgcGFyZW50Ll9sb2FkUXVldWUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKEhvd2xlci5fY2FuUGxheUV2ZW50LCBzZWxmLl9sb2FkRm4sIGZhbHNlKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gZW5kZWQgbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2VuZExpc3RlbmVyOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIE9ubHkgaGFuZGxlIHRoZSBgZW5kZWRgYCBldmVudCBpZiB0aGUgZHVyYXRpb24gaXMgSW5maW5pdHkuXG4gICAgICBpZiAocGFyZW50Ll9kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgLy8gVXBkYXRlIHRoZSBwYXJlbnQgZHVyYXRpb24gdG8gbWF0Y2ggdGhlIHJlYWwgYXVkaW8gZHVyYXRpb24uXG4gICAgICAgIC8vIFJvdW5kIHVwIHRoZSBkdXJhdGlvbiB0byBhY2NvdW50IGZvciB0aGUgbG93ZXIgcHJlY2lzaW9uIGluIEhUTUw1IEF1ZGlvLlxuICAgICAgICBwYXJlbnQuX2R1cmF0aW9uID0gTWF0aC5jZWlsKHNlbGYuX25vZGUuZHVyYXRpb24gKiAxMCkgLyAxMDtcblxuICAgICAgICAvLyBVcGRhdGUgdGhlIHNwcml0ZSB0aGF0IGNvcnJlc3BvbmRzIHRvIHRoZSByZWFsIGR1cmF0aW9uLlxuICAgICAgICBpZiAocGFyZW50Ll9zcHJpdGUuX19kZWZhdWx0WzFdID09PSBJbmZpbml0eSkge1xuICAgICAgICAgIHBhcmVudC5fc3ByaXRlLl9fZGVmYXVsdFsxXSA9IHBhcmVudC5fZHVyYXRpb24gKiAxMDAwO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUnVuIHRoZSByZWd1bGFyIGVuZGVkIG1ldGhvZC5cbiAgICAgICAgcGFyZW50Ll9lbmRlZChzZWxmKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyIHNpbmNlIHRoZSBkdXJhdGlvbiBpcyBub3cgY29ycmVjdC5cbiAgICAgIHNlbGYuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRGbiwgZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICAvKiogSGVscGVyIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgdmFyIGNhY2hlID0ge307XG5cbiAgLyoqXG4gICAqIEJ1ZmZlciBhIHNvdW5kIGZyb20gVVJMLCBEYXRhIFVSSSBvciBjYWNoZSBhbmQgZGVjb2RlIHRvIGF1ZGlvIHNvdXJjZSAoV2ViIEF1ZGlvIEFQSSkuXG4gICAqIEBwYXJhbSAge0hvd2x9IHNlbGZcbiAgICovXG4gIHZhciBsb2FkQnVmZmVyID0gZnVuY3Rpb24oc2VsZikge1xuICAgIHZhciB1cmwgPSBzZWxmLl9zcmM7XG5cbiAgICAvLyBDaGVjayBpZiB0aGUgYnVmZmVyIGhhcyBhbHJlYWR5IGJlZW4gY2FjaGVkIGFuZCB1c2UgaXQgaW5zdGVhZC5cbiAgICBpZiAoY2FjaGVbdXJsXSkge1xuICAgICAgLy8gU2V0IHRoZSBkdXJhdGlvbiBmcm9tIHRoZSBjYWNoZS5cbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gY2FjaGVbdXJsXS5kdXJhdGlvbjtcblxuICAgICAgLy8gTG9hZCB0aGUgc291bmQgaW50byB0aGlzIEhvd2wuXG4gICAgICBsb2FkU291bmQoc2VsZik7XG5cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoL15kYXRhOlteO10rO2Jhc2U2NCwvLnRlc3QodXJsKSkge1xuICAgICAgLy8gRGVjb2RlIHRoZSBiYXNlNjQgZGF0YSBVUkkgd2l0aG91dCBYSFIsIHNpbmNlIHNvbWUgYnJvd3NlcnMgZG9uJ3Qgc3VwcG9ydCBpdC5cbiAgICAgIHZhciBkYXRhID0gYXRvYih1cmwuc3BsaXQoJywnKVsxXSk7XG4gICAgICB2YXIgZGF0YVZpZXcgPSBuZXcgVWludDhBcnJheShkYXRhLmxlbmd0aCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8ZGF0YS5sZW5ndGg7ICsraSkge1xuICAgICAgICBkYXRhVmlld1tpXSA9IGRhdGEuY2hhckNvZGVBdChpKTtcbiAgICAgIH1cblxuICAgICAgZGVjb2RlQXVkaW9EYXRhKGRhdGFWaWV3LmJ1ZmZlciwgc2VsZik7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIExvYWQgdGhlIGJ1ZmZlciBmcm9tIHRoZSBVUkwuXG4gICAgICB2YXIgeGhyID0gbmV3IFhNTEh0dHBSZXF1ZXN0KCk7XG4gICAgICB4aHIub3BlbihzZWxmLl94aHIubWV0aG9kLCB1cmwsIHRydWUpO1xuICAgICAgeGhyLndpdGhDcmVkZW50aWFscyA9IHNlbGYuX3hoci53aXRoQ3JlZGVudGlhbHM7XG4gICAgICB4aHIucmVzcG9uc2VUeXBlID0gJ2FycmF5YnVmZmVyJztcblxuICAgICAgLy8gQXBwbHkgYW55IGN1c3RvbSBoZWFkZXJzIHRvIHRoZSByZXF1ZXN0LlxuICAgICAgaWYgKHNlbGYuX3hoci5oZWFkZXJzKSB7XG4gICAgICAgIE9iamVjdC5rZXlzKHNlbGYuX3hoci5oZWFkZXJzKS5mb3JFYWNoKGZ1bmN0aW9uKGtleSkge1xuICAgICAgICAgIHhoci5zZXRSZXF1ZXN0SGVhZGVyKGtleSwgc2VsZi5feGhyLmhlYWRlcnNba2V5XSk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICB4aHIub25sb2FkID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBnZXQgYSBzdWNjZXNzZnVsIHJlc3BvbnNlIGJhY2suXG4gICAgICAgIHZhciBjb2RlID0gKHhoci5zdGF0dXMgKyAnJylbMF07XG4gICAgICAgIGlmIChjb2RlICE9PSAnMCcgJiYgY29kZSAhPT0gJzInICYmIGNvZGUgIT09ICczJykge1xuICAgICAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdGYWlsZWQgbG9hZGluZyBhdWRpbyBmaWxlIHdpdGggc3RhdHVzOiAnICsgeGhyLnN0YXR1cyArICcuJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgZGVjb2RlQXVkaW9EYXRhKHhoci5yZXNwb25zZSwgc2VsZik7XG4gICAgICB9O1xuICAgICAgeGhyLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgLy8gSWYgdGhlcmUgaXMgYW4gZXJyb3IsIHN3aXRjaCB0byBIVE1MNSBBdWRpby5cbiAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgc2VsZi5faHRtbDUgPSB0cnVlO1xuICAgICAgICAgIHNlbGYuX3dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICAgICAgc2VsZi5fc291bmRzID0gW107XG4gICAgICAgICAgZGVsZXRlIGNhY2hlW3VybF07XG4gICAgICAgICAgc2VsZi5sb2FkKCk7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzYWZlWGhyU2VuZCh4aHIpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogU2VuZCB0aGUgWEhSIHJlcXVlc3Qgd3JhcHBlZCBpbiBhIHRyeS9jYXRjaC5cbiAgICogQHBhcmFtICB7T2JqZWN0fSB4aHIgWEhSIHRvIHNlbmQuXG4gICAqL1xuICB2YXIgc2FmZVhoclNlbmQgPSBmdW5jdGlvbih4aHIpIHtcbiAgICB0cnkge1xuICAgICAgeGhyLnNlbmQoKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICB4aHIub25lcnJvcigpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogRGVjb2RlIGF1ZGlvIGRhdGEgZnJvbSBhbiBhcnJheSBidWZmZXIuXG4gICAqIEBwYXJhbSAge0FycmF5QnVmZmVyfSBhcnJheWJ1ZmZlciBUaGUgYXVkaW8gZGF0YS5cbiAgICogQHBhcmFtICB7SG93bH0gICAgICAgIHNlbGZcbiAgICovXG4gIHZhciBkZWNvZGVBdWRpb0RhdGEgPSBmdW5jdGlvbihhcnJheWJ1ZmZlciwgc2VsZikge1xuICAgIC8vIEZpcmUgYSBsb2FkIGVycm9yIGlmIHNvbWV0aGluZyBicm9rZS5cbiAgICB2YXIgZXJyb3IgPSBmdW5jdGlvbigpIHtcbiAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdEZWNvZGluZyBhdWRpbyBkYXRhIGZhaWxlZC4nKTtcbiAgICB9O1xuXG4gICAgLy8gTG9hZCB0aGUgc291bmQgb24gc3VjY2Vzcy5cbiAgICB2YXIgc3VjY2VzcyA9IGZ1bmN0aW9uKGJ1ZmZlcikge1xuICAgICAgaWYgKGJ1ZmZlciAmJiBzZWxmLl9zb3VuZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjYWNoZVtzZWxmLl9zcmNdID0gYnVmZmVyO1xuICAgICAgICBsb2FkU291bmQoc2VsZiwgYnVmZmVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGVycm9yKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIC8vIERlY29kZSB0aGUgYnVmZmVyIGludG8gYW4gYXVkaW8gc291cmNlLlxuICAgIGlmICh0eXBlb2YgUHJvbWlzZSAhPT0gJ3VuZGVmaW5lZCcgJiYgSG93bGVyLmN0eC5kZWNvZGVBdWRpb0RhdGEubGVuZ3RoID09PSAxKSB7XG4gICAgICBIb3dsZXIuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnJheWJ1ZmZlcikudGhlbihzdWNjZXNzKS5jYXRjaChlcnJvcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIEhvd2xlci5jdHguZGVjb2RlQXVkaW9EYXRhKGFycmF5YnVmZmVyLCBzdWNjZXNzLCBlcnJvcik7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFNvdW5kIGlzIG5vdyBsb2FkZWQsIHNvIGZpbmlzaCBzZXR0aW5nIGV2ZXJ5dGhpbmcgdXAgYW5kIGZpcmUgdGhlIGxvYWRlZCBldmVudC5cbiAgICogQHBhcmFtICB7SG93bH0gc2VsZlxuICAgKiBAcGFyYW0gIHtPYmplY3R9IGJ1ZmZlciBUaGUgZGVjb2RlZCBidWZmZXIgc291bmQgc291cmNlLlxuICAgKi9cbiAgdmFyIGxvYWRTb3VuZCA9IGZ1bmN0aW9uKHNlbGYsIGJ1ZmZlcikge1xuICAgIC8vIFNldCB0aGUgZHVyYXRpb24uXG4gICAgaWYgKGJ1ZmZlciAmJiAhc2VsZi5fZHVyYXRpb24pIHtcbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gYnVmZmVyLmR1cmF0aW9uO1xuICAgIH1cblxuICAgIC8vIFNldHVwIGEgc3ByaXRlIGlmIG5vbmUgaXMgZGVmaW5lZC5cbiAgICBpZiAoT2JqZWN0LmtleXMoc2VsZi5fc3ByaXRlKS5sZW5ndGggPT09IDApIHtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9IHtfX2RlZmF1bHQ6IFswLCBzZWxmLl9kdXJhdGlvbiAqIDEwMDBdfTtcbiAgICB9XG5cbiAgICAvLyBGaXJlIHRoZSBsb2FkZWQgZXZlbnQuXG4gICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgIHNlbGYuX2VtaXQoJ2xvYWQnKTtcbiAgICAgIHNlbGYuX2xvYWRRdWV1ZSgpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogU2V0dXAgdGhlIGF1ZGlvIGNvbnRleHQgd2hlbiBhdmFpbGFibGUsIG9yIHN3aXRjaCB0byBIVE1MNSBBdWRpbyBtb2RlLlxuICAgKi9cbiAgdmFyIHNldHVwQXVkaW9Db250ZXh0ID0gZnVuY3Rpb24oKSB7XG4gICAgLy8gSWYgd2UgaGF2ZSBhbHJlYWR5IGRldGVjdGVkIHRoYXQgV2ViIEF1ZGlvIGlzbid0IHN1cHBvcnRlZCwgZG9uJ3QgcnVuIHRoaXMgc3RlcCBhZ2Fpbi5cbiAgICBpZiAoIUhvd2xlci51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgd2UgYXJlIHVzaW5nIFdlYiBBdWRpbyBhbmQgc2V0dXAgdGhlIEF1ZGlvQ29udGV4dCBpZiB3ZSBhcmUuXG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2YgQXVkaW9Db250ZXh0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBIb3dsZXIuY3R4ID0gbmV3IEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygd2Via2l0QXVkaW9Db250ZXh0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBIb3dsZXIuY3R4ID0gbmV3IHdlYmtpdEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgSG93bGVyLnVzaW5nV2ViQXVkaW8gPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9IGNhdGNoKGUpIHtcbiAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIGF1ZGlvIGNvbnRleHQgY3JlYXRpb24gc3RpbGwgZmFpbGVkLCBzZXQgdXNpbmcgd2ViIGF1ZGlvIHRvIGZhbHNlLlxuICAgIGlmICghSG93bGVyLmN0eCkge1xuICAgICAgSG93bGVyLnVzaW5nV2ViQXVkaW8gPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBpZiBhIHdlYnZpZXcgaXMgYmVpbmcgdXNlZCBvbiBpT1M4IG9yIGVhcmxpZXIgKHJhdGhlciB0aGFuIHRoZSBicm93c2VyKS5cbiAgICAvLyBJZiBpdCBpcywgZGlzYWJsZSBXZWIgQXVkaW8gYXMgaXQgY2F1c2VzIGNyYXNoaW5nLlxuICAgIHZhciBpT1MgPSAoL2lQKGhvbmV8b2R8YWQpLy50ZXN0KEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnBsYXRmb3JtKSk7XG4gICAgdmFyIGFwcFZlcnNpb24gPSBIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci5hcHBWZXJzaW9uLm1hdGNoKC9PUyAoXFxkKylfKFxcZCspXz8oXFxkKyk/Lyk7XG4gICAgdmFyIHZlcnNpb24gPSBhcHBWZXJzaW9uID8gcGFyc2VJbnQoYXBwVmVyc2lvblsxXSwgMTApIDogbnVsbDtcbiAgICBpZiAoaU9TICYmIHZlcnNpb24gJiYgdmVyc2lvbiA8IDkpIHtcbiAgICAgIHZhciBzYWZhcmkgPSAvc2FmYXJpLy50ZXN0KEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnVzZXJBZ2VudC50b0xvd2VyQ2FzZSgpKTtcbiAgICAgIGlmIChIb3dsZXIuX25hdmlnYXRvciAmJiAhc2FmYXJpKSB7XG4gICAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIGFuZCBleHBvc2UgdGhlIG1hc3RlciBHYWluTm9kZSB3aGVuIHVzaW5nIFdlYiBBdWRpbyAodXNlZnVsIGZvciBwbHVnaW5zIG9yIGFkdmFuY2VkIHVzYWdlKS5cbiAgICBpZiAoSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluID0gKHR5cGVvZiBIb3dsZXIuY3R4LmNyZWF0ZUdhaW4gPT09ICd1bmRlZmluZWQnKSA/IEhvd2xlci5jdHguY3JlYXRlR2Fpbk5vZGUoKSA6IEhvd2xlci5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgSG93bGVyLm1hc3RlckdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZShIb3dsZXIuX211dGVkID8gMCA6IEhvd2xlci5fdm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluLmNvbm5lY3QoSG93bGVyLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgfVxuXG4gICAgLy8gUmUtcnVuIHRoZSBzZXR1cCBvbiBIb3dsZXIuXG4gICAgSG93bGVyLl9zZXR1cCgpO1xuICB9O1xuXG4gIC8vIEFkZCBzdXBwb3J0IGZvciBBTUQgKEFzeW5jaHJvbm91cyBNb2R1bGUgRGVmaW5pdGlvbikgbGlicmFyaWVzIHN1Y2ggYXMgcmVxdWlyZS5qcy5cbiAgaWYgKHR5cGVvZiBkZWZpbmUgPT09ICdmdW5jdGlvbicgJiYgZGVmaW5lLmFtZCkge1xuICAgIGRlZmluZShbXSwgZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBIb3dsZXI6IEhvd2xlcixcbiAgICAgICAgSG93bDogSG93bFxuICAgICAgfTtcbiAgICB9KTtcbiAgfVxuXG4gIC8vIEFkZCBzdXBwb3J0IGZvciBDb21tb25KUyBsaWJyYXJpZXMgc3VjaCBhcyBicm93c2VyaWZ5LlxuICBpZiAodHlwZW9mIGV4cG9ydHMgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZXhwb3J0cy5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgZXhwb3J0cy5Ib3dsID0gSG93bDtcbiAgfVxuXG4gIC8vIEFkZCB0byBnbG9iYWwgaW4gTm9kZS5qcyAoZm9yIHRlc3RpbmcsIGV0YykuXG4gIGlmICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJykge1xuICAgIGdsb2JhbC5Ib3dsZXJHbG9iYWwgPSBIb3dsZXJHbG9iYWw7XG4gICAgZ2xvYmFsLkhvd2xlciA9IEhvd2xlcjtcbiAgICBnbG9iYWwuSG93bCA9IEhvd2w7XG4gICAgZ2xvYmFsLlNvdW5kID0gU291bmQ7XG4gIH0gZWxzZSBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHsgIC8vIERlZmluZSBnbG9iYWxseSBpbiBjYXNlIEFNRCBpcyBub3QgYXZhaWxhYmxlIG9yIHVudXNlZC5cbiAgICB3aW5kb3cuSG93bGVyR2xvYmFsID0gSG93bGVyR2xvYmFsO1xuICAgIHdpbmRvdy5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgd2luZG93Lkhvd2wgPSBIb3dsO1xuICAgIHdpbmRvdy5Tb3VuZCA9IFNvdW5kO1xuICB9XG59KSgpO1xuXG5cbi8qIVxuICogIFNwYXRpYWwgUGx1Z2luIC0gQWRkcyBzdXBwb3J0IGZvciBzdGVyZW8gYW5kIDNEIGF1ZGlvIHdoZXJlIFdlYiBBdWRpbyBpcyBzdXBwb3J0ZWQuXG4gKiAgXG4gKiAgaG93bGVyLmpzIHYyLjIuNFxuICogIGhvd2xlcmpzLmNvbVxuICpcbiAqICAoYykgMjAxMy0yMDIwLCBKYW1lcyBTaW1wc29uIG9mIEdvbGRGaXJlIFN0dWRpb3NcbiAqICBnb2xkZmlyZXN0dWRpb3MuY29tXG4gKlxuICogIE1JVCBMaWNlbnNlXG4gKi9cblxuKGZ1bmN0aW9uKCkge1xuXG4gICd1c2Ugc3RyaWN0JztcblxuICAvLyBTZXR1cCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUuX3BvcyA9IFswLCAwLCAwXTtcbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5fb3JpZW50YXRpb24gPSBbMCwgMCwgLTEsIDAsIDEsIDBdO1xuXG4gIC8qKiBHbG9iYWwgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogSGVscGVyIG1ldGhvZCB0byB1cGRhdGUgdGhlIHN0ZXJlbyBwYW5uaW5nIHBvc2l0aW9uIG9mIGFsbCBjdXJyZW50IEhvd2xzLlxuICAgKiBGdXR1cmUgSG93bHMgd2lsbCBub3QgdXNlIHRoaXMgdmFsdWUgdW5sZXNzIGV4cGxpY2l0bHkgc2V0LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHBhbiBBIHZhbHVlIG9mIC0xLjAgaXMgYWxsIHRoZSB3YXkgbGVmdCBhbmQgMS4wIGlzIGFsbCB0aGUgd2F5IHJpZ2h0LlxuICAgKiBAcmV0dXJuIHtIb3dsZXIvTnVtYmVyfSAgICAgU2VsZiBvciBjdXJyZW50IHN0ZXJlbyBwYW5uaW5nIHZhbHVlLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5zdGVyZW8gPSBmdW5jdGlvbihwYW4pIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuY3R4IHx8ICFzZWxmLmN0eC5saXN0ZW5lcikge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBIb3dscyBhbmQgdXBkYXRlIHRoZWlyIHN0ZXJlbyBwYW5uaW5nLlxuICAgIGZvciAodmFyIGk9c2VsZi5faG93bHMubGVuZ3RoLTE7IGk+PTA7IGktLSkge1xuICAgICAgc2VsZi5faG93bHNbaV0uc3RlcmVvKHBhbik7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIHBvc2l0aW9uIG9mIHRoZSBsaXN0ZW5lciBpbiAzRCBjYXJ0ZXNpYW4gc3BhY2UuIFNvdW5kcyB1c2luZ1xuICAgKiAzRCBwb3NpdGlvbiB3aWxsIGJlIHJlbGF0aXZlIHRvIHRoZSBsaXN0ZW5lcidzIHBvc2l0aW9uLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggVGhlIHgtcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgVGhlIHktcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHogVGhlIHotcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcmV0dXJuIHtIb3dsZXIvQXJyYXl9ICAgU2VsZiBvciBjdXJyZW50IGxpc3RlbmVyIHBvc2l0aW9uLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5wb3MgPSBmdW5jdGlvbih4LCB5LCB6KSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLmN0eCB8fCAhc2VsZi5jdHgubGlzdGVuZXIpIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIFNldCB0aGUgZGVmYXVsdHMgZm9yIG9wdGlvbmFsICd5JyAmICd6Jy5cbiAgICB5ID0gKHR5cGVvZiB5ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9wb3NbMV0gOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IHNlbGYuX3Bvc1syXSA6IHo7XG5cbiAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICBzZWxmLl9wb3MgPSBbeCwgeSwgel07XG5cbiAgICAgIGlmICh0eXBlb2Ygc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5wb3NpdGlvblguc2V0VGFyZ2V0QXRUaW1lKHNlbGYuX3Bvc1swXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25ZLnNldFRhcmdldEF0VGltZShzZWxmLl9wb3NbMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnBvc2l0aW9uWi5zZXRUYXJnZXRBdFRpbWUoc2VsZi5fcG9zWzJdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuc2V0UG9zaXRpb24oc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBzZWxmLl9wb3M7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIGRpcmVjdGlvbiB0aGUgbGlzdGVuZXIgaXMgcG9pbnRpbmcgaW4gdGhlIDNEIGNhcnRlc2lhbiBzcGFjZS5cbiAgICogQSBmcm9udCBhbmQgdXAgdmVjdG9yIG11c3QgYmUgcHJvdmlkZWQuIFRoZSBmcm9udCBpcyB0aGUgZGlyZWN0aW9uIHRoZVxuICAgKiBmYWNlIG9mIHRoZSBsaXN0ZW5lciBpcyBwb2ludGluZywgYW5kIHVwIGlzIHRoZSBkaXJlY3Rpb24gdGhlIHRvcCBvZiB0aGVcbiAgICogbGlzdGVuZXIgaXMgcG9pbnRpbmcuIFRodXMsIHRoZXNlIHZhbHVlcyBhcmUgZXhwZWN0ZWQgdG8gYmUgYXQgcmlnaHQgYW5nbGVzXG4gICAqIGZyb20gZWFjaCBvdGhlci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4ICAgVGhlIHgtb3JpZW50YXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgICBUaGUgeS1vcmllbnRhdGlvbiBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geiAgIFRoZSB6LW9yaWVudGF0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4VXAgVGhlIHgtb3JpZW50YXRpb24gb2YgdGhlIHRvcCBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geVVwIFRoZSB5LW9yaWVudGF0aW9uIG9mIHRoZSB0b3Agb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHpVcCBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgdG9wIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHJldHVybiB7SG93bGVyL0FycmF5fSAgICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IG9yaWVudGF0aW9uIHZlY3RvcnMuXG4gICAqL1xuICBIb3dsZXJHbG9iYWwucHJvdG90eXBlLm9yaWVudGF0aW9uID0gZnVuY3Rpb24oeCwgeSwgeiwgeFVwLCB5VXAsIHpVcCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5jdHggfHwgIXNlbGYuY3R4Lmxpc3RlbmVyKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBTZXQgdGhlIGRlZmF1bHRzIGZvciBvcHRpb25hbCAneScgJiAneicuXG4gICAgdmFyIG9yID0gc2VsZi5fb3JpZW50YXRpb247XG4gICAgeSA9ICh0eXBlb2YgeSAhPT0gJ251bWJlcicpID8gb3JbMV0gOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IG9yWzJdIDogejtcbiAgICB4VXAgPSAodHlwZW9mIHhVcCAhPT0gJ251bWJlcicpID8gb3JbM10gOiB4VXA7XG4gICAgeVVwID0gKHR5cGVvZiB5VXAgIT09ICdudW1iZXInKSA/IG9yWzRdIDogeVVwO1xuICAgIHpVcCA9ICh0eXBlb2YgelVwICE9PSAnbnVtYmVyJykgPyBvcls1XSA6IHpVcDtcblxuICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gW3gsIHksIHosIHhVcCwgeVVwLCB6VXBdO1xuXG4gICAgICBpZiAodHlwZW9mIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRYICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5mb3J3YXJkWC5zZXRUYXJnZXRBdFRpbWUoeCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuZm9yd2FyZFkuc2V0VGFyZ2V0QXRUaW1lKHksIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRaLnNldFRhcmdldEF0VGltZSh6LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci51cFguc2V0VGFyZ2V0QXRUaW1lKHhVcCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIudXBZLnNldFRhcmdldEF0VGltZSh5VXAsIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnVwWi5zZXRUYXJnZXRBdFRpbWUoelVwLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuc2V0T3JpZW50YXRpb24oeCwgeSwgeiwgeFVwLCB5VXAsIHpVcCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBvcjtcbiAgICB9XG5cbiAgICByZXR1cm4gc2VsZjtcbiAgfTtcblxuICAvKiogR3JvdXAgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogQWRkIG5ldyBwcm9wZXJ0aWVzIHRvIHRoZSBjb3JlIGluaXQuXG4gICAqIEBwYXJhbSAge0Z1bmN0aW9ufSBfc3VwZXIgQ29yZSBpbml0IG1ldGhvZC5cbiAgICogQHJldHVybiB7SG93bH1cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLmluaXQgPSAoZnVuY3Rpb24oX3N1cGVyKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uKG8pIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdXNlci1kZWZpbmVkIGRlZmF1bHQgcHJvcGVydGllcy5cbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gby5vcmllbnRhdGlvbiB8fCBbMSwgMCwgMF07XG4gICAgICBzZWxmLl9zdGVyZW8gPSBvLnN0ZXJlbyB8fCBudWxsO1xuICAgICAgc2VsZi5fcG9zID0gby5wb3MgfHwgbnVsbDtcbiAgICAgIHNlbGYuX3Bhbm5lckF0dHIgPSB7XG4gICAgICAgIGNvbmVJbm5lckFuZ2xlOiB0eXBlb2Ygby5jb25lSW5uZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVJbm5lckFuZ2xlIDogMzYwLFxuICAgICAgICBjb25lT3V0ZXJBbmdsZTogdHlwZW9mIG8uY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lT3V0ZXJBbmdsZSA6IDM2MCxcbiAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8uY29uZU91dGVyR2FpbiAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckdhaW4gOiAwLFxuICAgICAgICBkaXN0YW5jZU1vZGVsOiB0eXBlb2Ygby5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8uZGlzdGFuY2VNb2RlbCA6ICdpbnZlcnNlJyxcbiAgICAgICAgbWF4RGlzdGFuY2U6IHR5cGVvZiBvLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ubWF4RGlzdGFuY2UgOiAxMDAwMCxcbiAgICAgICAgcGFubmluZ01vZGVsOiB0eXBlb2Ygby5wYW5uaW5nTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5wYW5uaW5nTW9kZWwgOiAnSFJURicsXG4gICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5yZWZEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJlZkRpc3RhbmNlIDogMSxcbiAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucm9sbG9mZkZhY3RvciAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJvbGxvZmZGYWN0b3IgOiAxXG4gICAgICB9O1xuXG4gICAgICAvLyBTZXR1cCBldmVudCBsaXN0ZW5lcnMuXG4gICAgICBzZWxmLl9vbnN0ZXJlbyA9IG8ub25zdGVyZW8gPyBbe2ZuOiBvLm9uc3RlcmVvfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucG9zID0gby5vbnBvcyA/IFt7Zm46IG8ub25wb3N9XSA6IFtdO1xuICAgICAgc2VsZi5fb25vcmllbnRhdGlvbiA9IG8ub25vcmllbnRhdGlvbiA/IFt7Zm46IG8ub25vcmllbnRhdGlvbn1dIDogW107XG5cbiAgICAgIC8vIENvbXBsZXRlIGluaXRpbGl6YXRpb24gd2l0aCBob3dsZXIuanMgY29yZSdzIGluaXQgZnVuY3Rpb24uXG4gICAgICByZXR1cm4gX3N1cGVyLmNhbGwodGhpcywgbyk7XG4gICAgfTtcbiAgfSkoSG93bC5wcm90b3R5cGUuaW5pdCk7XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIHN0ZXJlbyBwYW5uaW5nIG9mIHRoZSBhdWRpbyBzb3VyY2UgZm9yIHRoaXMgc291bmQgb3IgYWxsIGluIHRoZSBncm91cC5cbiAgICogQHBhcmFtICB7TnVtYmVyfSBwYW4gIEEgdmFsdWUgb2YgLTEuMCBpcyBhbGwgdGhlIHdheSBsZWZ0IGFuZCAxLjAgaXMgYWxsIHRoZSB3YXkgcmlnaHQuXG4gICAqIEBwYXJhbSAge051bWJlcn0gaWQgKG9wdGlvbmFsKSBUaGUgc291bmQgSUQuIElmIG5vbmUgaXMgcGFzc2VkLCBhbGwgaW4gZ3JvdXAgd2lsbCBiZSB1cGRhdGVkLlxuICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHN0ZXJlbyBwYW5uaW5nIHZhbHVlLlxuICAgKi9cbiAgSG93bC5wcm90b3R5cGUuc3RlcmVvID0gZnVuY3Rpb24ocGFuLCBpZCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHN0ZXJlbyBwYW4gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ3N0ZXJlbycsXG4gICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5zdGVyZW8ocGFuLCBpZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBmb3IgUGFubmVyU3RlcmVvTm9kZSBzdXBwb3J0IGFuZCBmYWxsYmFjayB0byBQYW5uZXJOb2RlIGlmIGl0IGRvZXNuJ3QgZXhpc3QuXG4gICAgdmFyIHBhbm5lclR5cGUgPSAodHlwZW9mIEhvd2xlci5jdHguY3JlYXRlU3RlcmVvUGFubmVyID09PSAndW5kZWZpbmVkJykgPyAnc3BhdGlhbCcgOiAnc3RlcmVvJztcblxuICAgIC8vIFNldHVwIHRoZSBncm91cCdzIHN0ZXJlbyBwYW5uaW5nIGlmIG5vIElEIGlzIHBhc3NlZC5cbiAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgLy8gUmV0dXJuIHRoZSBncm91cCdzIHN0ZXJlbyBwYW5uaW5nIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgcGFuID09PSAnbnVtYmVyJykge1xuICAgICAgICBzZWxmLl9zdGVyZW8gPSBwYW47XG4gICAgICAgIHNlbGYuX3BvcyA9IFtwYW4sIDAsIDBdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX3N0ZXJlbztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHN0cmVvIHBhbm5pbmcgb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHBhbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICBzb3VuZC5fc3RlcmVvID0gcGFuO1xuICAgICAgICAgIHNvdW5kLl9wb3MgPSBbcGFuLCAwLCAwXTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gSWYgd2UgYXJlIGZhbGxpbmcgYmFjaywgbWFrZSBzdXJlIHRoZSBwYW5uaW5nTW9kZWwgaXMgZXF1YWxwb3dlci5cbiAgICAgICAgICAgIHNvdW5kLl9wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCA9ICdlcXVhbHBvd2VyJztcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyIHx8ICFzb3VuZC5fcGFubmVyLnBhbikge1xuICAgICAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgcGFubmVyVHlwZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChwYW5uZXJUeXBlID09PSAnc3BhdGlhbCcpIHtcbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWC5zZXRWYWx1ZUF0VGltZShwYW4sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKDAsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25aLnNldFZhbHVlQXRUaW1lKDAsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24ocGFuLCAwLCAwKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wYW4uc2V0VmFsdWVBdFRpbWUocGFuLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdzdGVyZW8nLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fc3RlcmVvO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIDNEIHNwYXRpYWwgcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZSBmb3IgdGhpcyBzb3VuZCBvciBncm91cCByZWxhdGl2ZSB0byB0aGUgZ2xvYmFsIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggIFRoZSB4LXBvc2l0aW9uIG9mIHRoZSBhdWRpbyBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geSAgVGhlIHktcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6ICBUaGUgei1wb3NpdGlvbiBvZiB0aGUgYXVkaW8gc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9BcnJheX0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IDNEIHNwYXRpYWwgcG9zaXRpb246IFt4LCB5LCB6XS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnBvcyA9IGZ1bmN0aW9uKHgsIHksIHosIGlkKSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBjaGFuZ2UgcG9zaXRpb24gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ3BvcycsXG4gICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5wb3MoeCwgeSwgeiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IDAgOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IC0wLjUgOiB6O1xuXG4gICAgLy8gU2V0dXAgdGhlIGdyb3VwJ3Mgc3BhdGlhbCBwb3NpdGlvbiBpZiBubyBJRCBpcyBwYXNzZWQuXG4gICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBzcGF0aWFsIHBvc2l0aW9uIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgc2VsZi5fcG9zID0gW3gsIHksIHpdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX3BvcztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHNwYXRpYWwgcG9zaXRpb24gb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX3BvcyA9IFt4LCB5LCB6XTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyIHx8IHNvdW5kLl9wYW5uZXIucGFuKSB7XG4gICAgICAgICAgICAgIHNldHVwUGFubmVyKHNvdW5kLCAnc3BhdGlhbCcpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIucG9zaXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWC5zZXRWYWx1ZUF0VGltZSh4LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblkuc2V0VmFsdWVBdFRpbWUoeSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25aLnNldFZhbHVlQXRUaW1lKHosIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5zZXRQb3NpdGlvbih4LCB5LCB6KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdwb3MnLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fcG9zO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIGRpcmVjdGlvbiB0aGUgYXVkaW8gc291cmNlIGlzIHBvaW50aW5nIGluIHRoZSAzRCBjYXJ0ZXNpYW4gY29vcmRpbmF0ZVxuICAgKiBzcGFjZS4gRGVwZW5kaW5nIG9uIGhvdyBkaXJlY3Rpb24gdGhlIHNvdW5kIGlzLCBiYXNlZCBvbiB0aGUgYGNvbmVgIGF0dHJpYnV0ZXMsXG4gICAqIGEgc291bmQgcG9pbnRpbmcgYXdheSBmcm9tIHRoZSBsaXN0ZW5lciBjYW4gYmUgcXVpZXQgb3Igc2lsZW50LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggIFRoZSB4LW9yaWVudGF0aW9uIG9mIHRoZSBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geSAgVGhlIHktb3JpZW50YXRpb24gb2YgdGhlIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6ICBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9BcnJheX0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IDNEIHNwYXRpYWwgb3JpZW50YXRpb246IFt4LCB5LCB6XS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLm9yaWVudGF0aW9uID0gZnVuY3Rpb24oeCwgeSwgeiwgaWQpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBvcmllbnRhdGlvbiB3aGVuIGNhcGFibGUuXG4gICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgIGV2ZW50OiAnb3JpZW50YXRpb24nLFxuICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYub3JpZW50YXRpb24oeCwgeSwgeiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IHNlbGYuX29yaWVudGF0aW9uWzFdIDogeTtcbiAgICB6ID0gKHR5cGVvZiB6ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9vcmllbnRhdGlvblsyXSA6IHo7XG5cbiAgICAvLyBTZXR1cCB0aGUgZ3JvdXAncyBzcGF0aWFsIG9yaWVudGF0aW9uIGlmIG5vIElEIGlzIHBhc3NlZC5cbiAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgLy8gUmV0dXJuIHRoZSBncm91cCdzIHNwYXRpYWwgb3JpZW50YXRpb24gaWYgbm8gcGFyYW1ldGVycyBhcmUgcGFzc2VkLlxuICAgICAgaWYgKHR5cGVvZiB4ID09PSAnbnVtYmVyJykge1xuICAgICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IFt4LCB5LCB6XTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBzZWxmLl9vcmllbnRhdGlvbjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHNwYXRpYWwgb3JpZW50YXRpb24gb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX29yaWVudGF0aW9uID0gW3gsIHksIHpdO1xuXG4gICAgICAgICAgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAvLyBDaGVjayBpZiB0aGVyZSBpcyBhIHBhbm5lciBzZXR1cCBhbmQgY3JlYXRlIGEgbmV3IG9uZSBpZiBub3QuXG4gICAgICAgICAgICBpZiAoIXNvdW5kLl9wYW5uZXIpIHtcbiAgICAgICAgICAgICAgLy8gTWFrZSBzdXJlIHdlIGhhdmUgYSBwb3NpdGlvbiB0byBzZXR1cCB0aGUgbm9kZSB3aXRoLlxuICAgICAgICAgICAgICBpZiAoIXNvdW5kLl9wb3MpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcG9zID0gc2VsZi5fcG9zIHx8IFswLCAwLCAtMC41XTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIHNldHVwUGFubmVyKHNvdW5kLCAnc3BhdGlhbCcpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWC5zZXRWYWx1ZUF0VGltZSh4LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblkuc2V0VmFsdWVBdFRpbWUoeSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25aLnNldFZhbHVlQXRUaW1lKHosIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5zZXRPcmllbnRhdGlvbih4LCB5LCB6KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdvcmllbnRhdGlvbicsIHNvdW5kLl9pZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIHNvdW5kLl9vcmllbnRhdGlvbjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBwYW5uZXIgbm9kZSdzIGF0dHJpYnV0ZXMgZm9yIGEgc291bmQgb3IgZ3JvdXAgb2Ygc291bmRzLlxuICAgKiBUaGlzIG1ldGhvZCBjYW4gb3B0aW9uYWxsIHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICogICBwYW5uZXJBdHRyKCkgLT4gUmV0dXJucyB0aGUgZ3JvdXAncyB2YWx1ZXMuXG4gICAqICAgcGFubmVyQXR0cihpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyB2YWx1ZXMuXG4gICAqICAgcGFubmVyQXR0cihvKSAtPiBTZXQncyB0aGUgdmFsdWVzIG9mIGFsbCBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgKiAgIHBhbm5lckF0dHIobywgaWQpIC0+IFNldCdzIHRoZSB2YWx1ZXMgb2YgcGFzc2VkIHNvdW5kIGlkLlxuICAgKlxuICAgKiAgIEF0dHJpYnV0ZXM6XG4gICAqICAgICBjb25lSW5uZXJBbmdsZSAtICgzNjAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgYW4gYW5nbGUsIGluIGRlZ3JlZXMsXG4gICAqICAgICAgICAgICAgICAgICAgICAgIGluc2lkZSBvZiB3aGljaCB0aGVyZSB3aWxsIGJlIG5vIHZvbHVtZSByZWR1Y3Rpb24uXG4gICAqICAgICBjb25lT3V0ZXJBbmdsZSAtICgzNjAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgYW4gYW5nbGUsIGluIGRlZ3JlZXMsXG4gICAqICAgICAgICAgICAgICAgICAgICAgIG91dHNpZGUgb2Ygd2hpY2ggdGhlIHZvbHVtZSB3aWxsIGJlIHJlZHVjZWQgdG8gYSBjb25zdGFudCB2YWx1ZSBvZiBgY29uZU91dGVyR2FpbmAuXG4gICAqICAgICBjb25lT3V0ZXJHYWluIC0gKDAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgdGhlIGdhaW4gb3V0c2lkZSBvZiB0aGVcbiAgICogICAgICAgICAgICAgICAgICAgICBgY29uZU91dGVyQW5nbGVgLiBJdCBpcyBhIGxpbmVhciB2YWx1ZSBpbiB0aGUgcmFuZ2UgYFswLCAxXWAuXG4gICAqICAgICBkaXN0YW5jZU1vZGVsIC0gKCdpbnZlcnNlJyBieSBkZWZhdWx0KSBEZXRlcm1pbmVzIGFsZ29yaXRobSB1c2VkIHRvIHJlZHVjZSB2b2x1bWUgYXMgYXVkaW8gbW92ZXMgYXdheSBmcm9tXG4gICAqICAgICAgICAgICAgICAgICAgICAgbGlzdGVuZXIuIENhbiBiZSBgbGluZWFyYCwgYGludmVyc2VgIG9yIGBleHBvbmVudGlhbC5cbiAgICogICAgIG1heERpc3RhbmNlIC0gKDEwMDAwIGJ5IGRlZmF1bHQpIFRoZSBtYXhpbXVtIGRpc3RhbmNlIGJldHdlZW4gc291cmNlIGFuZCBsaXN0ZW5lciwgYWZ0ZXIgd2hpY2ggdGhlIHZvbHVtZVxuICAgKiAgICAgICAgICAgICAgICAgICB3aWxsIG5vdCBiZSByZWR1Y2VkIGFueSBmdXJ0aGVyLlxuICAgKiAgICAgcmVmRGlzdGFuY2UgLSAoMSBieSBkZWZhdWx0KSBBIHJlZmVyZW5jZSBkaXN0YW5jZSBmb3IgcmVkdWNpbmcgdm9sdW1lIGFzIHNvdXJjZSBtb3ZlcyBmdXJ0aGVyIGZyb20gdGhlIGxpc3RlbmVyLlxuICAgKiAgICAgICAgICAgICAgICAgICBUaGlzIGlzIHNpbXBseSBhIHZhcmlhYmxlIG9mIHRoZSBkaXN0YW5jZSBtb2RlbCBhbmQgaGFzIGEgZGlmZmVyZW50IGVmZmVjdCBkZXBlbmRpbmcgb24gd2hpY2ggbW9kZWxcbiAgICogICAgICAgICAgICAgICAgICAgaXMgdXNlZCBhbmQgdGhlIHNjYWxlIG9mIHlvdXIgY29vcmRpbmF0ZXMuIEdlbmVyYWxseSwgdm9sdW1lIHdpbGwgYmUgZXF1YWwgdG8gMSBhdCB0aGlzIGRpc3RhbmNlLlxuICAgKiAgICAgcm9sbG9mZkZhY3RvciAtICgxIGJ5IGRlZmF1bHQpIEhvdyBxdWlja2x5IHRoZSB2b2x1bWUgcmVkdWNlcyBhcyBzb3VyY2UgbW92ZXMgZnJvbSBsaXN0ZW5lci4gVGhpcyBpcyBzaW1wbHkgYVxuICAgKiAgICAgICAgICAgICAgICAgICAgIHZhcmlhYmxlIG9mIHRoZSBkaXN0YW5jZSBtb2RlbCBhbmQgY2FuIGJlIGluIHRoZSByYW5nZSBvZiBgWzAsIDFdYCB3aXRoIGBsaW5lYXJgIGFuZCBgWzAsIFx1MjIxRV1gXG4gICAqICAgICAgICAgICAgICAgICAgICAgd2l0aCBgaW52ZXJzZWAgYW5kIGBleHBvbmVudGlhbGAuXG4gICAqICAgICBwYW5uaW5nTW9kZWwgLSAoJ0hSVEYnIGJ5IGRlZmF1bHQpIERldGVybWluZXMgd2hpY2ggc3BhdGlhbGl6YXRpb24gYWxnb3JpdGhtIGlzIHVzZWQgdG8gcG9zaXRpb24gYXVkaW8uXG4gICAqICAgICAgICAgICAgICAgICAgICAgQ2FuIGJlIGBIUlRGYCBvciBgZXF1YWxwb3dlcmAuXG4gICAqXG4gICAqIEByZXR1cm4ge0hvd2wvT2JqZWN0fSBSZXR1cm5zIHNlbGYgb3IgY3VycmVudCBwYW5uZXIgYXR0cmlidXRlcy5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnBhbm5lckF0dHIgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgdmFyIGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgdmFyIG8sIGlkLCBzb3VuZDtcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGJhc2VkIG9uIGFyZ3VtZW50cy5cbiAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBwYW5uZXIgYXR0cmlidXRlIHZhbHVlcy5cbiAgICAgIHJldHVybiBzZWxmLl9wYW5uZXJBdHRyO1xuICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgIGlmICh0eXBlb2YgYXJnc1swXSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgbyA9IGFyZ3NbMF07XG5cbiAgICAgICAgLy8gU2V0IHRoZSBncm91J3MgcGFubmVyIGF0dHJpYnV0ZSB2YWx1ZXMuXG4gICAgICAgIGlmICh0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgaWYgKCFvLnBhbm5lckF0dHIpIHtcbiAgICAgICAgICAgIG8ucGFubmVyQXR0ciA9IHtcbiAgICAgICAgICAgICAgY29uZUlubmVyQW5nbGU6IG8uY29uZUlubmVyQW5nbGUsXG4gICAgICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiBvLmNvbmVPdXRlckFuZ2xlLFxuICAgICAgICAgICAgICBjb25lT3V0ZXJHYWluOiBvLmNvbmVPdXRlckdhaW4sXG4gICAgICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IG8uZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICAgICAgbWF4RGlzdGFuY2U6IG8ubWF4RGlzdGFuY2UsXG4gICAgICAgICAgICAgIHJlZkRpc3RhbmNlOiBvLnJlZkRpc3RhbmNlLFxuICAgICAgICAgICAgICByb2xsb2ZmRmFjdG9yOiBvLnJvbGxvZmZGYWN0b3IsXG4gICAgICAgICAgICAgIHBhbm5pbmdNb2RlbDogby5wYW5uaW5nTW9kZWxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHtcbiAgICAgICAgICAgIGNvbmVJbm5lckFuZ2xlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVJbm5lckFuZ2xlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5jb25lSW5uZXJBbmdsZSA6IHNlbGYuX2NvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgICAgY29uZU91dGVyQW5nbGU6IHR5cGVvZiBvLnBhbm5lckF0dHIuY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLmNvbmVPdXRlckFuZ2xlIDogc2VsZi5fY29uZU91dGVyQW5nbGUsXG4gICAgICAgICAgICBjb25lT3V0ZXJHYWluOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVPdXRlckdhaW4gIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLmNvbmVPdXRlckdhaW4gOiBzZWxmLl9jb25lT3V0ZXJHYWluLFxuICAgICAgICAgICAgZGlzdGFuY2VNb2RlbDogdHlwZW9mIG8ucGFubmVyQXR0ci5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5kaXN0YW5jZU1vZGVsIDogc2VsZi5fZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICAgIG1heERpc3RhbmNlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5tYXhEaXN0YW5jZSA6IHNlbGYuX21heERpc3RhbmNlLFxuICAgICAgICAgICAgcmVmRGlzdGFuY2U6IHR5cGVvZiBvLnBhbm5lckF0dHIucmVmRGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnJlZkRpc3RhbmNlIDogc2VsZi5fcmVmRGlzdGFuY2UsXG4gICAgICAgICAgICByb2xsb2ZmRmFjdG9yOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3IgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3IgOiBzZWxmLl9yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgICAgcGFubmluZ01vZGVsOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5lckF0dHIucGFubmluZ01vZGVsIDogc2VsZi5fcGFubmluZ01vZGVsXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoaXMgc291bmQncyBwYW5uZXIgYXR0cmlidXRlIHZhbHVlcy5cbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQocGFyc2VJbnQoYXJnc1swXSwgMTApKTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX3Bhbm5lckF0dHIgOiBzZWxmLl9wYW5uZXJBdHRyO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgIG8gPSBhcmdzWzBdO1xuICAgICAgaWQgPSBwYXJzZUludChhcmdzWzFdLCAxMCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHRoZSB2YWx1ZXMgb2YgdGhlIHNwZWNpZmllZCBzb3VuZHMuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgLy8gTWVyZ2UgdGhlIG5ldyB2YWx1ZXMgaW50byB0aGUgc291bmQuXG4gICAgICAgIHZhciBwYSA9IHNvdW5kLl9wYW5uZXJBdHRyO1xuICAgICAgICBwYSA9IHtcbiAgICAgICAgICBjb25lSW5uZXJBbmdsZTogdHlwZW9mIG8uY29uZUlubmVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lSW5uZXJBbmdsZSA6IHBhLmNvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiB0eXBlb2Ygby5jb25lT3V0ZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckFuZ2xlIDogcGEuY29uZU91dGVyQW5nbGUsXG4gICAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8uY29uZU91dGVyR2FpbiAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckdhaW4gOiBwYS5jb25lT3V0ZXJHYWluLFxuICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IHR5cGVvZiBvLmRpc3RhbmNlTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5kaXN0YW5jZU1vZGVsIDogcGEuZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICBtYXhEaXN0YW5jZTogdHlwZW9mIG8ubWF4RGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5tYXhEaXN0YW5jZSA6IHBhLm1heERpc3RhbmNlLFxuICAgICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5yZWZEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJlZkRpc3RhbmNlIDogcGEucmVmRGlzdGFuY2UsXG4gICAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucm9sbG9mZkZhY3RvciAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJvbGxvZmZGYWN0b3IgOiBwYS5yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgIHBhbm5pbmdNb2RlbDogdHlwZW9mIG8ucGFubmluZ01vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmluZ01vZGVsIDogcGEucGFubmluZ01vZGVsXG4gICAgICAgIH07XG5cbiAgICAgICAgLy8gQ3JlYXRlIGEgbmV3IHBhbm5lciBub2RlIGlmIG9uZSBkb2Vzbid0IGFscmVhZHkgZXhpc3QuXG4gICAgICAgIHZhciBwYW5uZXIgPSBzb3VuZC5fcGFubmVyO1xuICAgICAgICBpZiAoIXBhbm5lcikge1xuICAgICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBoYXZlIGEgcG9zaXRpb24gdG8gc2V0dXAgdGhlIG5vZGUgd2l0aC5cbiAgICAgICAgICBpZiAoIXNvdW5kLl9wb3MpIHtcbiAgICAgICAgICAgIHNvdW5kLl9wb3MgPSBzZWxmLl9wb3MgfHwgWzAsIDAsIC0wLjVdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZS5cbiAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgJ3NwYXRpYWwnKTtcbiAgICAgICAgICBwYW5uZXIgPSBzb3VuZC5fcGFubmVyXG4gICAgICAgIH1cblxuICAgICAgICAvLyBVcGRhdGUgdGhlIHBhbm5lciB2YWx1ZXMgb3IgY3JlYXRlIGEgbmV3IHBhbm5lciBpZiBub25lIGV4aXN0cy5cbiAgICAgICAgcGFubmVyLmNvbmVJbm5lckFuZ2xlID0gcGEuY29uZUlubmVyQW5nbGU7XG4gICAgICAgIHBhbm5lci5jb25lT3V0ZXJBbmdsZSA9IHBhLmNvbmVPdXRlckFuZ2xlO1xuICAgICAgICBwYW5uZXIuY29uZU91dGVyR2FpbiA9IHBhLmNvbmVPdXRlckdhaW47XG4gICAgICAgIHBhbm5lci5kaXN0YW5jZU1vZGVsID0gcGEuZGlzdGFuY2VNb2RlbDtcbiAgICAgICAgcGFubmVyLm1heERpc3RhbmNlID0gcGEubWF4RGlzdGFuY2U7XG4gICAgICAgIHBhbm5lci5yZWZEaXN0YW5jZSA9IHBhLnJlZkRpc3RhbmNlO1xuICAgICAgICBwYW5uZXIucm9sbG9mZkZhY3RvciA9IHBhLnJvbGxvZmZGYWN0b3I7XG4gICAgICAgIHBhbm5lci5wYW5uaW5nTW9kZWwgPSBwYS5wYW5uaW5nTW9kZWw7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqIFNpbmdsZSBTb3VuZCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBBZGQgbmV3IHByb3BlcnRpZXMgdG8gdGhlIGNvcmUgU291bmQgaW5pdC5cbiAgICogQHBhcmFtICB7RnVuY3Rpb259IF9zdXBlciBDb3JlIFNvdW5kIGluaXQgbWV0aG9kLlxuICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICovXG4gIFNvdW5kLnByb3RvdHlwZS5pbml0ID0gKGZ1bmN0aW9uKF9zdXBlcikge1xuICAgIHJldHVybiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IHBhcmVudC5fb3JpZW50YXRpb247XG4gICAgICBzZWxmLl9zdGVyZW8gPSBwYXJlbnQuX3N0ZXJlbztcbiAgICAgIHNlbGYuX3BvcyA9IHBhcmVudC5fcG9zO1xuICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHBhcmVudC5fcGFubmVyQXR0cjtcblxuICAgICAgLy8gQ29tcGxldGUgaW5pdGlsaXphdGlvbiB3aXRoIGhvd2xlci5qcyBjb3JlIFNvdW5kJ3MgaW5pdCBmdW5jdGlvbi5cbiAgICAgIF9zdXBlci5jYWxsKHRoaXMpO1xuXG4gICAgICAvLyBJZiBhIHN0ZXJlbyBvciBwb3NpdGlvbiB3YXMgc3BlY2lmaWVkLCBzZXQgaXQgdXAuXG4gICAgICBpZiAoc2VsZi5fc3RlcmVvKSB7XG4gICAgICAgIHBhcmVudC5zdGVyZW8oc2VsZi5fc3RlcmVvKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcG9zKSB7XG4gICAgICAgIHBhcmVudC5wb3Moc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSwgc2VsZi5faWQpO1xuICAgICAgfVxuICAgIH07XG4gIH0pKFNvdW5kLnByb3RvdHlwZS5pbml0KTtcblxuICAvKipcbiAgICogT3ZlcnJpZGUgdGhlIFNvdW5kLnJlc2V0IG1ldGhvZCB0byBjbGVhbiB1cCBwcm9wZXJ0aWVzIGZyb20gdGhlIHNwYXRpYWwgcGx1Z2luLlxuICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gX3N1cGVyIFNvdW5kIHJlc2V0IG1ldGhvZC5cbiAgICogQHJldHVybiB7U291bmR9XG4gICAqL1xuICBTb3VuZC5wcm90b3R5cGUucmVzZXQgPSAoZnVuY3Rpb24oX3N1cGVyKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHBhcmVudCA9IHNlbGYuX3BhcmVudDtcblxuICAgICAgLy8gUmVzZXQgYWxsIHNwYXRpYWwgcGx1Z2luIHByb3BlcnRpZXMgb24gdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gcGFyZW50Ll9vcmllbnRhdGlvbjtcbiAgICAgIHNlbGYuX3N0ZXJlbyA9IHBhcmVudC5fc3RlcmVvO1xuICAgICAgc2VsZi5fcG9zID0gcGFyZW50Ll9wb3M7XG4gICAgICBzZWxmLl9wYW5uZXJBdHRyID0gcGFyZW50Ll9wYW5uZXJBdHRyO1xuXG4gICAgICAvLyBJZiBhIHN0ZXJlbyBvciBwb3NpdGlvbiB3YXMgc3BlY2lmaWVkLCBzZXQgaXQgdXAuXG4gICAgICBpZiAoc2VsZi5fc3RlcmVvKSB7XG4gICAgICAgIHBhcmVudC5zdGVyZW8oc2VsZi5fc3RlcmVvKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcG9zKSB7XG4gICAgICAgIHBhcmVudC5wb3Moc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSwgc2VsZi5faWQpO1xuICAgICAgfSBlbHNlIGlmIChzZWxmLl9wYW5uZXIpIHtcbiAgICAgICAgLy8gRGlzY29ubmVjdCB0aGUgcGFubmVyLlxuICAgICAgICBzZWxmLl9wYW5uZXIuZGlzY29ubmVjdCgwKTtcbiAgICAgICAgc2VsZi5fcGFubmVyID0gdW5kZWZpbmVkO1xuICAgICAgICBwYXJlbnQuX3JlZnJlc2hCdWZmZXIoc2VsZik7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbXBsZXRlIHJlc2V0dGluZyBvZiB0aGUgc291bmQuXG4gICAgICByZXR1cm4gX3N1cGVyLmNhbGwodGhpcyk7XG4gICAgfTtcbiAgfSkoU291bmQucHJvdG90eXBlLnJlc2V0KTtcblxuICAvKiogSGVscGVyIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZSBhbmQgc2F2ZSBpdCBvbiB0aGUgc291bmQuXG4gICAqIEBwYXJhbSAge1NvdW5kfSBzb3VuZCBTcGVjaWZpYyBzb3VuZCB0byBzZXR1cCBwYW5uaW5nIG9uLlxuICAgKiBAcGFyYW0ge1N0cmluZ30gdHlwZSBUeXBlIG9mIHBhbm5lciB0byBjcmVhdGU6ICdzdGVyZW8nIG9yICdzcGF0aWFsJy5cbiAgICovXG4gIHZhciBzZXR1cFBhbm5lciA9IGZ1bmN0aW9uKHNvdW5kLCB0eXBlKSB7XG4gICAgdHlwZSA9IHR5cGUgfHwgJ3NwYXRpYWwnO1xuXG4gICAgLy8gQ3JlYXRlIHRoZSBuZXcgcGFubmVyIG5vZGUuXG4gICAgaWYgKHR5cGUgPT09ICdzcGF0aWFsJykge1xuICAgICAgc291bmQuX3Bhbm5lciA9IEhvd2xlci5jdHguY3JlYXRlUGFubmVyKCk7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVJbm5lckFuZ2xlID0gc291bmQuX3Bhbm5lckF0dHIuY29uZUlubmVyQW5nbGU7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVPdXRlckFuZ2xlID0gc291bmQuX3Bhbm5lckF0dHIuY29uZU91dGVyQW5nbGU7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVPdXRlckdhaW4gPSBzb3VuZC5fcGFubmVyQXR0ci5jb25lT3V0ZXJHYWluO1xuICAgICAgc291bmQuX3Bhbm5lci5kaXN0YW5jZU1vZGVsID0gc291bmQuX3Bhbm5lckF0dHIuZGlzdGFuY2VNb2RlbDtcbiAgICAgIHNvdW5kLl9wYW5uZXIubWF4RGlzdGFuY2UgPSBzb3VuZC5fcGFubmVyQXR0ci5tYXhEaXN0YW5jZTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucmVmRGlzdGFuY2UgPSBzb3VuZC5fcGFubmVyQXR0ci5yZWZEaXN0YW5jZTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucm9sbG9mZkZhY3RvciA9IHNvdW5kLl9wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3I7XG4gICAgICBzb3VuZC5fcGFubmVyLnBhbm5pbmdNb2RlbCA9IHNvdW5kLl9wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbDtcblxuICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblguc2V0VmFsdWVBdFRpbWUoc291bmQuX3Bvc1swXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9wb3NbMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWi5zZXRWYWx1ZUF0VGltZShzb3VuZC5fcG9zWzJdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24oc291bmQuX3Bvc1swXSwgc291bmQuX3Bvc1sxXSwgc291bmQuX3Bvc1syXSk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0eXBlb2Ygc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblggIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblswXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25ZLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblsxXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25aLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblsyXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZC5fcGFubmVyLnNldE9yaWVudGF0aW9uKHNvdW5kLl9vcmllbnRhdGlvblswXSwgc291bmQuX29yaWVudGF0aW9uWzFdLCBzb3VuZC5fb3JpZW50YXRpb25bMl0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBzb3VuZC5fcGFubmVyID0gSG93bGVyLmN0eC5jcmVhdGVTdGVyZW9QYW5uZXIoKTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucGFuLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9zdGVyZW8sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgIH1cblxuICAgIHNvdW5kLl9wYW5uZXIuY29ubmVjdChzb3VuZC5fbm9kZSk7XG5cbiAgICAvLyBVcGRhdGUgdGhlIGNvbm5lY3Rpb25zLlxuICAgIGlmICghc291bmQuX3BhdXNlZCkge1xuICAgICAgc291bmQuX3BhcmVudC5wYXVzZShzb3VuZC5faWQsIHRydWUpLnBsYXkoc291bmQuX2lkLCB0cnVlKTtcbiAgICB9XG4gIH07XG59KSgpO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBdWRpb01hbmFnZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IExhYlNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTGFiU2NlbmUnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IGFueSB9IH0pPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICBkb2N1bWVudC5mb250cy5yZWFkeSxcbiAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDYwMCkpLFxuICAgIF0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBDb250aW51ZSBldmVuIGlmIGZvbnQgQVBJIGlzIHVuYXZhaWxhYmxlXG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb01hbmFnZXIoKTtcbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxhYlNjZW5lID0gbmV3IExhYlNjZW5lKCk7XG4gIGxhYlNjZW5lLmJpbmRTZXJ2aWNlcyhhdWRpbywgdWkpO1xuXG4gIHVpLm9uKCdzdGFydE1pc3Npb24nLCAoKSA9PiBsYWJTY2VuZS5zdGFydE1pc3Npb24oKSk7XG4gIHVpLm9uKCdyZXN0YXJ0TWlzc2lvbicsICgpID0+IGxhYlNjZW5lLnN0YXJ0TWlzc2lvbigpKTtcbiAgdWkub24oJ2Nsb3NlVGVybWluYWwnLCAoKSA9PiBsYWJTY2VuZS5vblRlcm1pbmFsQ2xvc2VkKCkpO1xuICB1aS5vbignc3RhdGlvblNvbHZlZCcsIChpZCkgPT4gbGFiU2NlbmUub25TdGF0aW9uU29sdmVkKGlkKSk7XG4gIHVpLm9uKCd3cm9uZ0F0dGVtcHQnLCAoKSA9PiBsYWJTY2VuZS5vbldyb25nQXR0ZW1wdCgpKTtcbiAgdWkub24oJ3BsYXlDbGljaycsICgpID0+IGF1ZGlvLnBsYXkoJ2NsaWNrJykpO1xuICB1aS5vbigncGxheU1pbmlDaGltZScsICgpID0+IGF1ZGlvLnBsYXlNaW5pQ2hpbWUoKSk7XG4gIHVpLm9uKCd0b2dnbGVNdXRlJywgKCkgPT4ge1xuICAgIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHVpLnNldE11dGVkTGFiZWwobXV0ZWQpO1xuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwNzEyMjAnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGcpID0+IHtcbiAgICAgICAgZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGcpO1xuICAgICAgICBnLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW2xhYlNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gRW5zdXJlIGdhbWUgcmVmZXJlbmNlIHN0YXlzIGFsaXZlXG4gIHZvaWQgZ2FtZTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiaW1wb3J0IHsgSG93bCwgSG93bGVyIH0gZnJvbSAnaG93bGVyJztcblxudHlwZSBTZnhOYW1lID0gJ2NsaWNrJyB8ICdvcGVuJyB8ICd1bmxvY2snIHwgJ2Vycm9yJyB8ICdmbHVjdHVhdGlvbicgfCAndmljdG9yeScgfCAnc3RlcCc7XG5cbmV4cG9ydCBjbGFzcyBBdWRpb01hbmFnZXIge1xuICBwcml2YXRlIGJnbTogSG93bCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNmeDogUGFydGlhbDxSZWNvcmQ8U2Z4TmFtZSwgSG93bD4+ID0ge307XG4gIHByaXZhdGUgbXV0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB1bmxvY2tlZCA9IGZhbHNlO1xuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bmxvY2tlZCkge1xuICAgICAgaWYgKHRoaXMuYmdtICYmICF0aGlzLmJnbS5wbGF5aW5nKCkgJiYgIXRoaXMubXV0ZWQpIHtcbiAgICAgICAgdGhpcy5iZ20ucGxheSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcblxuICAgIHRyeSB7XG4gICAgICBpZiAoSG93bGVyLmN0eCAmJiBIb3dsZXIuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICB2b2lkIEhvd2xlci5jdHgucmVzdW1lKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgYXV0b3BsYXkgZXJyb3JzXG4gICAgfVxuXG4gICAgdGhpcy5iZ20gPSBuZXcgSG93bCh7XG4gICAgICBzcmM6IFsnYXNzZXRzL2F1ZGlvL2xhYl9iZ20ubXAzJ10sXG4gICAgICBsb29wOiB0cnVlLFxuICAgICAgdm9sdW1lOiAwLjI4LFxuICAgICAgaHRtbDU6IGZhbHNlLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgc2Z4RmlsZXM6IFJlY29yZDxTZnhOYW1lLCB7IHBhdGg6IHN0cmluZzsgdm9sOiBudW1iZXIgfT4gPSB7XG4gICAgICBjbGljazogeyBwYXRoOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLCB2b2w6IDAuNSB9LFxuICAgICAgb3BlbjogeyBwYXRoOiAnYXNzZXRzL2F1ZGlvL3NmeF9vcGVuLndhdicsIHZvbDogMC41NSB9LFxuICAgICAgdW5sb2NrOiB7IHBhdGg6ICdhc3NldHMvYXVkaW8vc2Z4X3VubG9jay53YXYnLCB2b2w6IDAuNjUgfSxcbiAgICAgIGVycm9yOiB7IHBhdGg6ICdhc3NldHMvYXVkaW8vc2Z4X2Vycm9yLndhdicsIHZvbDogMC41NSB9LFxuICAgICAgZmx1Y3R1YXRpb246IHsgcGF0aDogJ2Fzc2V0cy9hdWRpby9zZnhfZmx1Y3R1YXRpb24ud2F2Jywgdm9sOiAwLjQ1IH0sXG4gICAgICB2aWN0b3J5OiB7IHBhdGg6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2Jywgdm9sOiAwLjcgfSxcbiAgICAgIHN0ZXA6IHsgcGF0aDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RlcC53YXYnLCB2b2w6IDAuMjIgfSxcbiAgICB9O1xuXG4gICAgKE9iamVjdC5rZXlzKHNmeEZpbGVzKSBhcyBTZnhOYW1lW10pLmZvckVhY2goKG5hbWUpID0+IHtcbiAgICAgIGNvbnN0IGNmZyA9IHNmeEZpbGVzW25hbWVdO1xuICAgICAgdGhpcy5zZnhbbmFtZV0gPSBuZXcgSG93bCh7XG4gICAgICAgIHNyYzogW2NmZy5wYXRoXSxcbiAgICAgICAgdm9sdW1lOiBjZmcudm9sLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBpZiAoIXRoaXMubXV0ZWQpIHtcbiAgICAgIHRoaXMuYmdtLnBsYXkoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheShuYW1lOiBTZnhOYW1lKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICB0aGlzLnNmeFtuYW1lXT8ucGxheSgpO1xuICB9XG5cbiAgLyoqXG4gICAqIFVwYmVhdCBsYXllcmVkIFdlYiBBdWRpbyBjaGltZS9mYW5mYXJlIHdoZW4gc3R1ZGVudHMgZ2V0IGEgc3RhdGlvbiByaWdodCFcbiAgICovXG4gIHB1YmxpYyBwbGF5Q29ycmVjdEZhbmZhcmUoaXNGaW5hbCA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgY3R4ID0gSG93bGVyLmN0eDtcbiAgICAgIGlmICghY3R4KSByZXR1cm47XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICB2b2lkIGN0eC5yZXN1bWUoKTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lICsgMC4wMjtcbiAgICAgIC8vIEFzY2VuZGluZyBtYWpvciA5dGggc2NpLWZpIGNlbGVicmF0aW9uIGFycGVnZ2lvXG4gICAgICBjb25zdCBub3RlcyA9IGlzRmluYWxcbiAgICAgICAgPyBbNTIzLjI1LCA2NTkuMjUsIDc4My45OSwgMTA0Ni41LCAxMTc0LjY2LCAxMzE4LjUxLCAxNTY3Ljk4XVxuICAgICAgICA6IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5LCAxMDQ2LjUsIDEzMTguNTFdO1xuXG4gICAgICBjb25zdCBtYXN0ZXIgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgbWFzdGVyLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yMiwgbm93KTtcbiAgICAgIG1hc3Rlci5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgICAgY29uc3Qgc3RhcnQgPSBub3cgKyBpICogMC4wNzU7XG4gICAgICAgIGNvbnN0IGR1ciA9IGkgPT09IG5vdGVzLmxlbmd0aCAtIDEgPyAwLjUyIDogMC4yMjtcblxuICAgICAgICAvLyBCcmlnaHQgdHJpYW5nbGUgbGVhZFxuICAgICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHN0YXJ0KTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBzdGFydCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjY1LCBzdGFydCArIDAuMDE1KTtcbiAgICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0ICsgZHVyKTtcbiAgICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChtYXN0ZXIpO1xuICAgICAgICBvc2Muc3RhcnQoc3RhcnQpO1xuICAgICAgICBvc2Muc3RvcChzdGFydCArIGR1ciArIDAuMDIpO1xuXG4gICAgICAgIC8vIFNwYXJrbGluZyBzaW5lIGhhcm1vbmljIGFuIG9jdGF2ZSB1cCBvbiB0b3Agbm90ZXNcbiAgICAgICAgaWYgKGkgPj0gMikge1xuICAgICAgICAgIGNvbnN0IHNoaW1tZXIgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgICAgIGNvbnN0IHNHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgICBzaGltbWVyLnR5cGUgPSAnc2luZSc7XG4gICAgICAgICAgc2hpbW1lci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSAqIDIsIHN0YXJ0KTtcbiAgICAgICAgICBzR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBzdGFydCk7XG4gICAgICAgICAgc0dhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjIyLCBzdGFydCArIDAuMDIpO1xuICAgICAgICAgIHNHYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyBkdXIgKiAwLjkpO1xuICAgICAgICAgIHNoaW1tZXIuY29ubmVjdChzR2Fpbik7XG4gICAgICAgICAgc0dhaW4uY29ubmVjdChtYXN0ZXIpO1xuICAgICAgICAgIHNoaW1tZXIuc3RhcnQoc3RhcnQpO1xuICAgICAgICAgIHNoaW1tZXIuc3RvcChzdGFydCArIGR1ciArIDAuMDIpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgLy8gV2FybSBjZWxlYnJhdG9yeSBjaG9yZCBzd2VsbCBvbiB0aGUgZmluYWwgYmVhdFxuICAgICAgY29uc3QgY2hvcmRTdGFydCA9IG5vdyArIChub3Rlcy5sZW5ndGggLSAxKSAqIDAuMDc1O1xuICAgICAgY29uc3QgY2hvcmRGcmVxcyA9IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5LCAxMDQ2LjVdO1xuICAgICAgY2hvcmRGcmVxcy5mb3JFYWNoKChmcmVxKSA9PiB7XG4gICAgICAgIGNvbnN0IHBhZCA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICAgIGNvbnN0IHBHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgcGFkLnR5cGUgPSAnc2luZSc7XG4gICAgICAgIHBhZC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgY2hvcmRTdGFydCk7XG4gICAgICAgIHBHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIGNob3JkU3RhcnQpO1xuICAgICAgICBwR2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTgsIGNob3JkU3RhcnQgKyAwLjA0KTtcbiAgICAgICAgcEdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBjaG9yZFN0YXJ0ICsgMC42NSk7XG4gICAgICAgIHBhZC5jb25uZWN0KHBHYWluKTtcbiAgICAgICAgcEdhaW4uY29ubmVjdChtYXN0ZXIpO1xuICAgICAgICBwYWQuc3RhcnQoY2hvcmRTdGFydCk7XG4gICAgICAgIHBhZC5zdG9wKGNob3JkU3RhcnQgKyAwLjY4KTtcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIFdlYiBBdWRpbyBlcnJvcnMgb24gcmVzdHJpY3RlZCBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogUXVpY2sgc3BhcmtsaW5nIHR3by1ub3RlIGNoaW1lIHdoZW4gdW5sb2NraW5nIGFuIGFjY2VzcyBjb2RlIGdhdGUuXG4gICAqL1xuICBwdWJsaWMgcGxheU1pbmlDaGltZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBjdHggPSBIb3dsZXIuY3R4O1xuICAgICAgaWYgKCFjdHgpIHJldHVybjtcbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB2b2lkIGN0eC5yZXN1bWUoKTtcbiAgICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZSArIDAuMDE7XG4gICAgICBbNjU5LjI1LCA5ODcuNzddLmZvckVhY2goKGZyZXEsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgbm93ICsgaWR4ICogMC4wNyk7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaWR4ICogMC4wNyk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjE2LCBub3cgKyBpZHggKiAwLjA3ICsgMC4wMTIpO1xuICAgICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaWR4ICogMC4wNyArIDAuMjIpO1xuICAgICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICAgIG9zYy5zdGFydChub3cgKyBpZHggKiAwLjA3KTtcbiAgICAgICAgb3NjLnN0b3Aobm93ICsgaWR4ICogMC4wNyArIDAuMjQpO1xuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmVcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogU3ludGhlc2l6ZWQgc2NpLWZpIGVtZXJnZW5jeSBrbGF4b24vYWxhcm0gd2hlbiBhIHBvd2VyIGZsdWN0dWF0aW9uIG9yIGJsYWNrb3V0IGJlZ2lucy5cbiAgICovXG4gIHB1YmxpYyBwbGF5RW1lcmdlbmN5QWxhcm0oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMudW5sb2NrZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgY3R4ID0gSG93bGVyLmN0eDtcbiAgICAgIGlmICghY3R4KSByZXR1cm47XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykgdm9pZCBjdHgucmVzdW1lKCk7XG5cbiAgICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZSArIDAuMDI7XG4gICAgICBjb25zdCBtYXN0ZXIgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgbWFzdGVyLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNiwgbm93KTtcblxuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MDAsIG5vdyk7XG4gICAgICBmaWx0ZXIuY29ubmVjdChtYXN0ZXIpO1xuICAgICAgbWFzdGVyLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcblxuICAgICAgLy8gVGhyZWUgY3Jpc3AgYWx0ZXJuYXRpbmcgcmVkLWFsZXJ0IGtsYXhvbiBwdWxzZXNcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHN0YXJ0ID0gbm93ICsgaSAqIDAuNDI7XG4gICAgICAgIGNvbnN0IGR1ciA9IDAuMzQ7XG4gICAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoODYwLCBzdGFydCk7XG4gICAgICAgIG9zYy5mcmVxdWVuY3kubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoNjIwLCBzdGFydCArIGR1cik7XG5cbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBzdGFydCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjU1LCBzdGFydCArIDAuMDMpO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC41LCBzdGFydCArIGR1ciAtIDAuMDYpO1xuICAgICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyBkdXIpO1xuXG4gICAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3QoZmlsdGVyKTtcbiAgICAgICAgb3NjLnN0YXJ0KHN0YXJ0KTtcbiAgICAgICAgb3NjLnN0b3Aoc3RhcnQgKyBkdXIgKyAwLjAyKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBXZWIgQXVkaW8gZXJyb3JzXG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFN5bnRoZXNpemVkIGNvbXB1dGVyL0FJIHZvaWNlIHByb21wdCB2aWEgV2ViIFNwZWVjaCBBUEkgd2hlbiBhIHN0YXRpb24gaXMgc29sdmVkLlxuICAgKiBHcmFjZWZ1bGx5IG5vLW9wcyBpZiBtdXRlZCBvciBpZiBzcGVlY2hTeW50aGVzaXMgaXMgdW5hdmFpbGFibGUuXG4gICAqL1xuICBwdWJsaWMgc3BlYWtDb21wdXRlclByb21wdCh0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBpZiAoXG4gICAgICAgIHR5cGVvZiB3aW5kb3cgPT09ICd1bmRlZmluZWQnIHx8XG4gICAgICAgICEoJ3NwZWVjaFN5bnRoZXNpcycgaW4gd2luZG93KSB8fFxuICAgICAgICB0eXBlb2YgU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlID09PSAndW5kZWZpbmVkJ1xuICAgICAgKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHN5bnRoID0gd2luZG93LnNwZWVjaFN5bnRoZXNpcztcbiAgICAgIHN5bnRoLmNhbmNlbCgpO1xuXG4gICAgICBjb25zdCB1dHRlciA9IG5ldyBTcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UodGV4dCk7XG4gICAgICB1dHRlci5sYW5nID0gJ2VuLVVTJztcbiAgICAgIHV0dGVyLnJhdGUgPSAxLjA4O1xuICAgICAgdXR0ZXIucGl0Y2ggPSAxLjE2O1xuICAgICAgdXR0ZXIudm9sdW1lID0gMC44NTtcblxuICAgICAgY29uc3Qgdm9pY2VzID0gc3ludGguZ2V0Vm9pY2VzPy4oKSA/PyBbXTtcbiAgICAgIGlmICh2b2ljZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBwcmVmZXJyZWQgPVxuICAgICAgICAgIHZvaWNlcy5maW5kKCh2KSA9PiAvZW5bLV9dVVMvaS50ZXN0KHYubGFuZykgJiYgL2dvb2dsZXxhcmlhfHppcmF8c2FtYW50aGF8YWxleHxkYW5pZWwvaS50ZXN0KHYubmFtZSkpIHx8XG4gICAgICAgICAgdm9pY2VzLmZpbmQoKHYpID0+IC9lblstX11VUy9pLnRlc3Qodi5sYW5nKSkgfHxcbiAgICAgICAgICB2b2ljZXMuZmluZCgodikgPT4gL15lbi9pLnRlc3Qodi5sYW5nKSk7XG4gICAgICAgIGlmIChwcmVmZXJyZWQpIHtcbiAgICAgICAgICB1dHRlci52b2ljZSA9IHByZWZlcnJlZDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBzeW50aC5zcGVhayh1dHRlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBHcmFjZWZ1bCBmYWxsYmFjayBpZiBzcGVlY2hTeW50aGVzaXMgaXMgcmVzdHJpY3RlZCBvciB1bmF2YWlsYWJsZVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubXV0ZWQgPSAhdGhpcy5tdXRlZDtcbiAgICBIb3dsZXIubXV0ZSh0aGlzLm11dGVkKTtcbiAgICBpZiAodGhpcy5tdXRlZCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcz8uY2FuY2VsKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBdWRpb01hbmFnZXIgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBwbGF0Zm9ybSB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IENFTEVCUkFUSU9OX0NBTExPVVRTLCBTVEFUSU9OUyB9IGZyb20gJy4uL3B1enpsZXMnO1xuaW1wb3J0IHsgR2FtZVN0YXRlU25hcHNob3QsIFNjcmVlblN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi4vdWknO1xuXG5jb25zdCBXT1JMRF9XSURUSCA9IDM5NjA7XG5jb25zdCBDT1JFX1ggPSAzNzIwO1xuY29uc3QgQkFTRV9IRUlHSFQgPSA3MjA7XG5jb25zdCBGTE9PUl9ZID0gNjAyO1xuY29uc3QgTU9WRV9TUEVFRCA9IDMxMDtcbmNvbnN0IElOVEVSQUNUX1JBRElVUyA9IDE0NTtcbmNvbnN0IFRPVEFMX1RJTUVfU0VDID0gMzAgKiA2MDsgLy8gMzA6MDAgY291bnRkb3duXG5jb25zdCBQTEFZRVJfQkFTRV9TQ0FMRSA9IDAuNjg7XG5cbi8vIEZhaXJlciBwb3dlciBmbHVjdHVhdGlvbiB0aW1pbmdzXG5jb25zdCBGTFVDVFVBVElPTl9GSVJTVF9JTlRFUlZBTCA9IDMyOyAvLyBzZWNvbmRzIGJlZm9yZSBmaXJzdCB3YXJuaW5nXG5jb25zdCBGTFVDVFVBVElPTl9NSU5fSU5URVJWQUwgPSAzNTtcbmNvbnN0IEZMVUNUVUFUSU9OX01BWF9JTlRFUlZBTCA9IDQ1O1xuY29uc3QgRkxVQ1RVQVRJT05fV0FSTklOR19TRUMgPSA0LjA7XG5jb25zdCBGTFVDVFVBVElPTl9EVVJBVElPTl9TRUMgPSAyLjg7XG5cbmludGVyZmFjZSBTdGF0aW9uVmlzdWFsIHtcbiAgaWQ6IG51bWJlcjtcbiAgeDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByb21wdEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcm9tcHRUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgZ2xvd0NpcmNsZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbn1cblxuaW50ZXJmYWNlIEVuZXJneVBhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAga2luZDogJ3NwYXJrJyB8ICdtb3RlJyB8ICdyaW5nJyB8ICdkdXN0JyB8ICdjb25mZXR0aSc7XG4gIHJvdD86IG51bWJlcjtcbiAgdnJvdD86IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIExhYlNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBhdWRpbyE6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSB1aSE6IFVJQ29udHJvbGxlcjtcblxuICAvLyBXb3JsZCBkaXNwbGF5IG9iamVjdHNcbiAgcHJpdmF0ZSBiZ1RpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBmbG9vclRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBjaXJjdWl0R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGVybWluYWxGeEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZmx1Y3R1YXRpb25PdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBvd2VyQ29yZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjb3JlR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgY29yZUxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgY29yZVN1YkxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gRGlyZWN0aW9uYWwgYmVhY29uICYgb2ZmLXNjcmVlbiBhcnJvd1xuICBwcml2YXRlIGJlYWNvbkNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYmVhY29uVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGJlYWNvbkJlYW0hOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGVkZ2VQb2ludGVyQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBlZGdlUG9pbnRlckJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBlZGdlUG9pbnRlclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcblxuICAvLyBQbGF5ZXJzXG4gIHByaXZhdGUgcDEhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIHAyITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBwMVRhZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHAyVGFnITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcDFGYWNpbmc6ICdsZWZ0JyB8ICdyaWdodCcgPSAncmlnaHQnO1xuICBwcml2YXRlIHAyRmFjaW5nOiAnbGVmdCcgfCAncmlnaHQnID0gJ3JpZ2h0JztcbiAgcHJpdmF0ZSBwMVRhcmdldFg6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHAxQXV0b09wZW5TdGF0aW9uOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwMVdhbGtQaGFzZSA9IDA7XG4gIHByaXZhdGUgcDJXYWxrUGhhc2UgPSAwO1xuICBwcml2YXRlIHAxTW92aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgcDJNb3ZpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjZWxlYnJhdGVUaW1lciA9IDA7XG4gIHByaXZhdGUgc3RlcENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBkdXN0Q29vbGRvd24gPSAwO1xuXG4gIC8vIFN0YXRpb25zICYgcGFydGljbGVzXG4gIHByaXZhdGUgc3RhdGlvblZpc3VhbHM6IFN0YXRpb25WaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIHBhcnRpY2xlczogRW5lcmd5UGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGFtYmllbnRTcGF3blRpbWVyID0gMDtcblxuICAvLyBJbnB1dCBrZXlzXG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICB3OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgczogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBkOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGU6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgc3BhY2U6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgbGVmdDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICByaWdodDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICB1cDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBkb3duOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGVudGVyOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNoaWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuICBwcml2YXRlIHByZXZHYW1lcGFkSW50ZXJhY3QgPSBbZmFsc2UsIGZhbHNlXTtcbiAgcHJpdmF0ZSBpc0NvYXJzZVBvaW50ZXIgPSBmYWxzZTtcblxuICAvLyBHYW1lIHN0YXRlXG4gIHByaXZhdGUgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgdGltZVJlbWFpbmluZ1NlYyA9IFRPVEFMX1RJTUVfU0VDO1xuICBwcml2YXRlIHNvbHZlZFN0YXRpb25zOiBudW1iZXJbXSA9IFtdO1xuICBwcml2YXRlIGFjdGl2ZVN0YXRpb25JZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdG90YWxBdHRlbXB0cyA9IDA7XG4gIHByaXZhdGUgY29ycmVjdEF0dGVtcHRzID0gMDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcblxuICAvLyBQb3dlciBmbHVjdHVhdGlvbiBzdGF0ZVxuICBwcml2YXRlIGZsdWN0dWF0aW9uVGltZXIgPSBGTFVDVFVBVElPTl9GSVJTVF9JTlRFUlZBTDtcbiAgcHJpdmF0ZSBmbHVjdHVhdGlvbldhcm5pbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBmbHVjdHVhdGlvbldhcm5pbmdTZWMgPSAwO1xuICBwcml2YXRlIGZsdWN0dWF0aW9uQWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgZmx1Y3R1YXRpb25SZW1haW5pbmcgPSAwO1xuICBwcml2YXRlIGFuaW1DbG9jayA9IDA7XG5cbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZUhhbmRsZXI6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTGFiU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTZXJ2aWNlcyhhdWRpbzogQXVkaW9NYW5hZ2VyLCB1aTogVUlDb250cm9sbGVyKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMudWkgPSB1aTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbGFiX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9sYWJfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsYWJfZmxvb3InLCAnYXNzZXRzL2JhY2tncm91bmRzL2xhYl9mbG9vcl9kZWNrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncDFfaWRsZScsICdhc3NldHMvc3ByaXRlcy9wMV9yZXNlYXJjaGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncDJfaWRsZScsICdhc3NldHMvc3ByaXRlcy9wMl9yZXNlYXJjaGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG93ZXJfY29yZScsICdhc3NldHMvc3ByaXRlcy9wb3dlcl9jb3JlLnBuZycpO1xuXG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdzdGF0aW9uX3Rlcm1pbmFsJywgJ2Fzc2V0cy9zcHJpdGVzL3N0YXRpb25fdGVybWluYWxfMngxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdwMV93YWxrJywgJ2Fzc2V0cy9zcHJpdGVzL3AxX3dhbGtfOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdwMl93YWxrJywgJ2Fzc2V0cy9zcHJpdGVzL3AyX3dhbGtfOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IHBlci1ydW4gZmxhZ3MgZm9yIHNpbmdsZXRvbiBzY2VuZSBzYWZldHlcbiAgICB0aGlzLnN0YXRpb25WaXN1YWxzID0gW107XG4gICAgdGhpcy5wYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLnAxVGFyZ2V0WCA9IG51bGw7XG4gICAgdGhpcy5wMUF1dG9PcGVuU3RhdGlvbiA9IG51bGw7XG4gICAgdGhpcy5wMUZhY2luZyA9ICdyaWdodCc7XG4gICAgdGhpcy5wMkZhY2luZyA9ICdyaWdodCc7XG4gICAgdGhpcy5wMU1vdmluZyA9IGZhbHNlO1xuICAgIHRoaXMucDJNb3ZpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmNlbGVicmF0ZVRpbWVyID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuaXNDb2Fyc2VQb2ludGVyID0gISF3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG5cbiAgICB0aGlzLmNyZWF0ZUFuaW1hdGlvbnMoKTtcbiAgICB0aGlzLmJ1aWxkV29ybGQoKTtcbiAgICB0aGlzLmJ1aWxkUGxheWVycygpO1xuICAgIHRoaXMuYnVpbGREaXJlY3Rpb25hbEd1aWRlcygpO1xuICAgIHRoaXMuc2V0dXBJbnB1dHMoKTtcbiAgICB0aGlzLnNldHVwQ2FtZXJhQW5kTGF5b3V0KCk7XG4gICAgdGhpcy5yZWdpc3RlckdhbWVIYW5kbGUoKTtcblxuICAgIC8vIFNlZWQgYW1iaWVudCBmbG9hdGluZyBlbmVyZ3kgcGFydGljbGVzIGFjcm9zcyB0aGUgbGFiXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzODsgaSsrKSB7XG4gICAgICB0aGlzLnNwYXduQW1iaWVudE1vdGUoUGhhc2VyLk1hdGguQmV0d2Vlbig2MCwgV09STERfV0lEVEggLSA4MCksIFBoYXNlci5NYXRoLkJldHdlZW4oMTQwLCBGTE9PUl9ZIC0gMjApKTtcbiAgICB9XG5cbiAgICAvLyBTeW5jIGluaXRpYWwgVUkgc3RhdGVcbiAgICB0aGlzLnVpLnN5bmNTdGF0ZSh0aGlzLmdldFN0YXRlU25hcHNob3QoKSk7XG4gICAgcGxhdGZvcm0uaGlkZVRvdWNoR2FtZXBhZCgpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemVIYW5kbGVyKTtcbiAgICAgICAgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIgPSBudWxsO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVBbmltYXRpb25zKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hbmltcy5leGlzdHMoJ3AxX3dhbGtfYW5pbScpKSB7XG4gICAgICB0aGlzLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogJ3AxX3dhbGtfYW5pbScsXG4gICAgICAgIGZyYW1lczogdGhpcy5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycygncDFfd2FsaycsIHsgc3RhcnQ6IDAsIGVuZDogMjMgfSksXG4gICAgICAgIGZyYW1lUmF0ZTogMTMsXG4gICAgICAgIHJlcGVhdDogLTEsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygncDJfd2Fsa19hbmltJykpIHtcbiAgICAgIHRoaXMuYW5pbXMuY3JlYXRlKHtcbiAgICAgICAga2V5OiAncDJfd2Fsa19hbmltJyxcbiAgICAgICAgZnJhbWVzOiB0aGlzLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKCdwMl93YWxrJywgeyBzdGFydDogMCwgZW5kOiAyMyB9KSxcbiAgICAgICAgZnJhbWVSYXRlOiAxMyxcbiAgICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRXb3JsZCgpOiB2b2lkIHtcbiAgICAvLyBCYWNrZ3JvdW5kIHdhbGwgdGlsZWQgc2VhbWxlc3NseVxuICAgIHRoaXMuYmdUaWxlID0gdGhpcy5hZGRcbiAgICAgIC50aWxlU3ByaXRlKDAsIDAsIFdPUkxEX1dJRFRILCA1NTAsICdsYWJfYmcnKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldFRpbGVTY2FsZSgwLjU0LCAwLjU0KVxuICAgICAgLnNldERlcHRoKDApO1xuXG4gICAgLy8gTWV0YWxsaWMgZmxvb3IgZGVjayB0aWxlZCBzZWFtbGVzc2x5XG4gICAgdGhpcy5mbG9vclRpbGUgPSB0aGlzLmFkZFxuICAgICAgLnRpbGVTcHJpdGUoMCwgNTIwLCBXT1JMRF9XSURUSCwgMjQwLCAnbGFiX2Zsb29yJylcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXRUaWxlU2NhbGUoMC40OCwgMC40OClcbiAgICAgIC5zZXREZXB0aCgxKTtcblxuICAgIC8vIE5lb24gY2lyY3VpdCB3aXJlcyBsYXllclxuICAgIHRoaXMuY2lyY3VpdEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcblxuICAgIC8vIFZlcnRpY2FsIGxpZ2h0IGJlYW0gZm9yIHRoZSBuZXh0IGFjdGl2ZSBzdGF0aW9uXG4gICAgdGhpcy5iZWFjb25CZWFtID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoU1RBVElPTlNbMF0ud29ybGRYLCBGTE9PUl9ZIC0gMTkwLCAxMTgsIDM4MCwgMHgyMmQzZWUsIDAuMDgpXG4gICAgICAuc2V0RGVwdGgoMy41KTtcblxuICAgIC8vIEFuaW1hdGVkIHRlcm1pbmFsIG1vbml0b3Igb3ZlcmxheXNcbiAgICB0aGlzLnRlcm1pbmFsRnhHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG5cbiAgICAvLyA1IFNjaWVuY2UgU3RhdGlvbnNcbiAgICBTVEFUSU9OUy5mb3JFYWNoKChzdCkgPT4ge1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoc3Qud29ybGRYLCBGTE9PUl9ZIC0gODgsIDEwOCwgMHgyMmQzZWUsIDAuMTIpXG4gICAgICAgIC5zZXREZXB0aCg0KTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLnNwcml0ZShzdC53b3JsZFgsIEZMT09SX1kgKyA0LCAnc3RhdGlvbl90ZXJtaW5hbCcsIDApXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0U2NhbGUoMC43NilcbiAgICAgICAgLnNldERlcHRoKDUpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlU3RhdGlvbklkICE9PSBudWxsKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmFicyh0aGlzLnAxLnggLSBzdC53b3JsZFgpO1xuICAgICAgICBpZiAoZGlzdCA8PSBJTlRFUkFDVF9SQURJVVMpIHtcbiAgICAgICAgICB0aGlzLm9wZW5TdGF0aW9uKHN0LmlkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnAxVGFyZ2V0WCA9IHN0LndvcmxkWDtcbiAgICAgICAgICB0aGlzLnAxQXV0b09wZW5TdGF0aW9uID0gc3QuaWQ7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZShzdC53b3JsZFgsIEZMT09SX1kgLSAyODQsIDMwNiwgNDYsIDB4MDYxMjIyLCAwLjk0KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDIyZDNlZSwgMC44KVxuICAgICAgICAuc2V0RGVwdGgoNyk7XG5cbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHN0LndvcmxkWCwgRkxPT1JfWSAtIDI4NCwgYFNULTAke3N0LmlkfTogJHtzdC5zaG9ydE5hbWV9YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzIycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2YwZjlmZicsXG4gICAgICAgICAgc2hhZG93OiB7IG9mZnNldFg6IDAsIG9mZnNldFk6IDIsIGNvbG9yOiAnIzAwMDAwMCcsIGJsdXI6IDQsIGZpbGw6IHRydWUgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgICAgY29uc3QgcHJvbXB0QmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKHN0LndvcmxkWCwgRkxPT1JfWSAtIDIzMCwgMzI0LCAzOCwgMHgwNTFhMmUsIDAuOTYpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweDM0ZDM5OSwgMC45NSlcbiAgICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnN0IHByb21wdFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChzdC53b3JsZFgsIEZMT09SX1kgLSAyMzAsICdcdTI1QjYgW0VdIC8gW0VOVEVSXSBPUEVOIFRFUk1JTkFMJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlIE1vbm9cIiwgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2VjZmRmNScsXG4gICAgICAgICAgc2hhZG93OiB7IG9mZnNldFg6IDAsIG9mZnNldFk6IDIsIGNvbG9yOiAnIzAwMDAwMCcsIGJsdXI6IDQsIGZpbGw6IHRydWUgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICB0aGlzLnN0YXRpb25WaXN1YWxzLnB1c2goe1xuICAgICAgICBpZDogc3QuaWQsXG4gICAgICAgIHg6IHN0LndvcmxkWCxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIHByb21wdEJnLFxuICAgICAgICBwcm9tcHRUZXh0LFxuICAgICAgICBnbG93Q2lyY2xlOiBnbG93LFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBNYXN0ZXIgUG93ZXIgQ29yZSBhdCBmYXIgcmlnaHRcbiAgICB0aGlzLmNvcmVHbG93ID0gdGhpcy5hZGQuY2lyY2xlKENPUkVfWCwgRkxPT1JfWSAtIDE0MCwgMTY1LCAweDIyZDNlZSwgMC4xNCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5wb3dlckNvcmUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKENPUkVfWCwgRkxPT1JfWSArIDgsICdwb3dlcl9jb3JlJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKDAuNzYpXG4gICAgICAuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5jb3JlTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoQ09SRV9YLCBGTE9PUl9ZIC0gMzIyLCAnTUFTVEVSIFBPV0VSIENPUkUnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzY3ZThmOScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoNiwgMTgsIDM0LCAwLjk0KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTQsIHk6IDYgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgIHRoaXMuY29yZVN1YkxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KENPUkVfWCwgRkxPT1JfWSAtIDI4NCwgYDAgLyAke1NUQVRJT05TLmxlbmd0aH0gU1RBVElPTlMgT05MSU5FYCwge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGFjZSBNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZGU2OGEnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDYsIDE4LCAzNCwgMC45KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgIC8vIEVuZXJneSBwYXJ0aWNsZXMgJiBjZWxlYnJhdG9yeSBidXJzdHMgbGF5ZXJcbiAgICB0aGlzLmZ4R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE2KTtcblxuICAgIC8vIFBvd2VyIGZsdWN0dWF0aW9uIGFtYmllbnQgb3ZlcmxheSAoYmVsb3cgSFRNTCBVSSBtb2RhbHMpXG4gICAgdGhpcy5mbHVjdHVhdGlvbk92ZXJsYXkgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIwKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQbGF5ZXJzKCk6IHZvaWQge1xuICAgIHRoaXMucDEgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSgyNDAsIEZMT09SX1kgKyA2LCAncDFfaWRsZScpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZShQTEFZRVJfQkFTRV9TQ0FMRSlcbiAgICAgIC5zZXREZXB0aCgxMCk7XG5cbiAgICB0aGlzLnAyID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoMzMwLCBGTE9PUl9ZICsgNiwgJ3AyX2lkbGUnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoUExBWUVSX0JBU0VfU0NBTEUpXG4gICAgICAuc2V0RGVwdGgoMTEpO1xuXG4gICAgdGhpcy5wMVRhZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh0aGlzLnAxLngsIHRoaXMucDEueSAtIDE5NiwgJ1AxIE5PVkEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzM4YmRmOCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoNiwgMTgsIDM0LCAwLjkyKScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDQgfSxcbiAgICAgICAgc2hhZG93OiB7IG9mZnNldFg6IDAsIG9mZnNldFk6IDIsIGNvbG9yOiAnIzAwMDAwMCcsIGJsdXI6IDQsIGZpbGw6IHRydWUgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgxNSk7XG5cbiAgICB0aGlzLnAyVGFnID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHRoaXMucDIueCwgdGhpcy5wMi55IC0gMTk2LCAnUDIgVk9MVCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE5cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmJiZjI0JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg2LCAxOCwgMzQsIDAuOTIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNCB9LFxuICAgICAgICBzaGFkb3c6IHsgb2Zmc2V0WDogMCwgb2Zmc2V0WTogMiwgY29sb3I6ICcjMDAwMDAwJywgYmx1cjogNCwgZmlsbDogdHJ1ZSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDE1KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGREaXJlY3Rpb25hbEd1aWRlcygpOiB2b2lkIHtcbiAgICAvLyBCb3VuY2luZyBiZWFjb24gYWJvdmUgdGhlIG5leHQgYWN0aXZlIHN0YXRpb25cbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDIxMCwgMzgsIDB4MDUyZTJiLCAwLjk1KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHgzNGQzOTksIDEpO1xuICAgIGNvbnN0IGFycm93ID0gdGhpcy5hZGQudHJpYW5nbGUoMCwgMjYsIC0xMiwgLTgsIDEyLCAtOCwgMCwgMTAsIDB4MzRkMzk5LCAxKTtcbiAgICB0aGlzLmJlYWNvblRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MjVCQyBORVhUIFNUQVRJT04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2E3ZjNkMCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5iZWFjb25Db250YWluZXIgPSB0aGlzLmFkZFxuICAgICAgLmNvbnRhaW5lcihTVEFUSU9OU1swXS53b3JsZFgsIEZMT09SX1kgLSAzNDQsIFtiZywgYXJyb3csIHRoaXMuYmVhY29uVGV4dF0pXG4gICAgICAuc2V0RGVwdGgoMTcpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBPZmYtc2NyZWVuIGRpcmVjdGlvbmFsIHBvaW50ZXIgYW5jaG9yZWQgdG8gdmlld3BvcnQgZWRnZVxuICAgIHRoaXMuZWRnZVBvaW50ZXJCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDIyMCwgNDYsIDB4MDYyMDM4LCAwLjk1KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHgyMmQzZWUsIDEpO1xuICAgIHRoaXMuZWRnZVBvaW50ZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdORVhUOiBTVC0wMSBcdTIxOTInLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2UwZjdmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5lZGdlUG9pbnRlckNvbnRhaW5lciA9IHRoaXMuYWRkXG4gICAgICAuY29udGFpbmVyKDIwMCwgMzYwLCBbdGhpcy5lZGdlUG9pbnRlckJnLCB0aGlzLmVkZ2VQb2ludGVyVGV4dF0pXG4gICAgICAuc2V0RGVwdGgoMTkpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5lZGdlUG9pbnRlckNvbnRhaW5lci5zZXRTY3JvbGxGYWN0b3IoMCwgMCwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwSW5wdXRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZCE7XG4gICAgdGhpcy5rZXlzID0ge1xuICAgICAgdzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgIGE6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICBzOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgZDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgIGU6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRSksXG4gICAgICBzcGFjZToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TUEFDRSksXG4gICAgICBsZWZ0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkxFRlQpLFxuICAgICAgcmlnaHQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUklHSFQpLFxuICAgICAgdXA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgZG93bjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5ET1dOKSxcbiAgICAgIGVudGVyOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkVOVEVSKSxcbiAgICAgIHNoaWZ0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNISUZUKSxcbiAgICB9O1xuXG4gICAgLy8gVGFwIGZsb29yIHRvIHdhbGsgUDEgKG1vYmlsZSAmIG1vdXNlIGNvbnZlbmllbmNlKVxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmFjdGl2ZVN0YXRpb25JZCAhPT0gbnVsbCkgcmV0dXJuO1xuICAgICAgaWYgKGN1cnJlbnRseU92ZXIubGVuZ3RoID4gMCkgcmV0dXJuO1xuICAgICAgY29uc3Qgd29ybGRQdCA9IHRoaXMuY2FtZXJhcy5tYWluLmdldFdvcmxkUG9pbnQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5wMVRhcmdldFggPSBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFB0LngsIDkwLCBXT1JMRF9XSURUSCAtIDEyMCk7XG4gICAgICB0aGlzLnAxQXV0b09wZW5TdGF0aW9uID0gbnVsbDtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBDYW1lcmFBbmRMYXlvdXQoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIFdPUkxEX1dJRFRILCBCQVNFX0hFSUdIVCk7XG4gICAgY29uc3QgYXBwbHlMYXlvdXQgPSAoKSA9PiB7XG4gICAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgICBjb25zdCB6b29tWSA9IGggLyBCQVNFX0hFSUdIVDtcbiAgICAgIGNvbnN0IGJhc2Vab29tID0gUGhhc2VyLk1hdGguQ2xhbXAoem9vbVksIDAuNTUsIDEuMzUpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Wm9vbShiYXNlWm9vbSk7XG4gICAgfTtcbiAgICBhcHBseUxheW91dCgpO1xuICAgIHRoaXMuYm91bmRSZXNpemVIYW5kbGVyID0gYXBwbHlMYXlvdXQ7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgYXBwbHlMYXlvdXQpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TWlzc2lvbigpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy50aW1lUmVtYWluaW5nU2VjID0gVE9UQUxfVElNRV9TRUM7XG4gICAgdGhpcy5zb2x2ZWRTdGF0aW9ucyA9IFtdO1xuICAgIHRoaXMuYWN0aXZlU3RhdGlvbklkID0gbnVsbDtcbiAgICB0aGlzLnRvdGFsQXR0ZW1wdHMgPSAwO1xuICAgIHRoaXMuY29ycmVjdEF0dGVtcHRzID0gMDtcbiAgICB0aGlzLmZsdWN0dWF0aW9uVGltZXIgPSBGTFVDVFVBVElPTl9GSVJTVF9JTlRFUlZBTDtcbiAgICB0aGlzLmZsdWN0dWF0aW9uV2FybmluZyA9IGZhbHNlO1xuICAgIHRoaXMuZmx1Y3R1YXRpb25XYXJuaW5nU2VjID0gMDtcbiAgICB0aGlzLmZsdWN0dWF0aW9uQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5mbHVjdHVhdGlvblJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy5jZWxlYnJhdGVUaW1lciA9IDA7XG4gICAgdGhpcy5wMS5zZXRQb3NpdGlvbigyNDAsIEZMT09SX1kgKyA2KTtcbiAgICB0aGlzLnAyLnNldFBvc2l0aW9uKDMzMCwgRkxPT1JfWSArIDYpO1xuICAgIHRoaXMucDFUYXJnZXRYID0gbnVsbDtcbiAgICB0aGlzLnAxQXV0b09wZW5TdGF0aW9uID0gbnVsbDtcbiAgICB0aGlzLnVpLnJlc2V0U2VsZWN0aW9ucygpO1xuICAgIHRoaXMucmVmcmVzaFN0YXRpb25WaXN1YWxzKCk7XG4gICAgdGhpcy51aS5zeW5jU3RhdGUodGhpcy5nZXRTdGF0ZVNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIG9uU3RhdGlvblNvbHZlZChzdGF0aW9uSWQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudG90YWxBdHRlbXB0cyArPSAxO1xuICAgIHRoaXMuY29ycmVjdEF0dGVtcHRzICs9IDE7XG4gICAgaWYgKCF0aGlzLnNvbHZlZFN0YXRpb25zLmluY2x1ZGVzKHN0YXRpb25JZCkpIHtcbiAgICAgIHRoaXMuc29sdmVkU3RhdGlvbnMucHVzaChzdGF0aW9uSWQpO1xuICAgIH1cbiAgICBjb25zdCBpc0ZpbmFsID0gdGhpcy5zb2x2ZWRTdGF0aW9ucy5sZW5ndGggPj0gU1RBVElPTlMubGVuZ3RoO1xuICAgIHRoaXMuYXVkaW8ucGxheSgndW5sb2NrJyk7XG4gICAgdGhpcy5hdWRpby5wbGF5Q29ycmVjdEZhbmZhcmUoaXNGaW5hbCk7XG4gICAgdGhpcy5yZWZyZXNoU3RhdGlvblZpc3VhbHMoKTtcblxuICAgIC8vIFN5bnRoZXNpemVkIGNvbXB1dGVyIHZvaWNlIHByb21wdCBhbm5vdW5jaW5nIHN0YXRpb24gY29tcGxldGlvbiAmIHVubG9ja2VkIGNvZGVcbiAgICBjb25zdCBzdCA9IFNUQVRJT05TLmZpbmQoKHMpID0+IHMuaWQgPT09IHN0YXRpb25JZCk7XG4gICAgaWYgKHN0KSB7XG4gICAgICBjb25zdCB2b2ljZUxpbmUgPSBpc0ZpbmFsXG4gICAgICAgID8gYFN0YXRpb24gJHtzdC5pZH0gb25saW5lLiBBY2Nlc3MgY29kZSAke3N0LmNvZGVDaGFyfSB1bmxvY2tlZC4gQWxsIHN5c3RlbXMgb3BlcmF0aW9uYWwuIEZhY2lsaXR5IHBvd2VyIHJlc3RvcmVkIWBcbiAgICAgICAgOiBgU3RhdGlvbiAke3N0LmlkfSBvbmxpbmUuICR7c3Quc2hvcnROYW1lfSB2ZXJpZmllZC4gQWNjZXNzIGNvZGUgJHtzdC5jb2RlQ2hhcn0gdW5sb2NrZWQuYDtcbiAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgzNTAsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5zcGVha0NvbXB1dGVyUHJvbXB0KHZvaWNlTGluZSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDZWxlYnJhdG9yeSBidXJzdCArIHNob2Nrd2F2ZSArIG5lb24gZ2xvdyBwdWxzZSArIGZsb2F0aW5nIGJhbm5lciArIGNoYXJhY3RlciBjZWxlYnJhdGlvblxuICAgIGlmIChzdCkge1xuICAgICAgdGhpcy5zcGF3bkNlbGVicmF0aW9uQnVyc3Qoc3Qud29ybGRYLCBGTE9PUl9ZIC0gMTEwLCBzdC5pZCwgc3QuY29kZUNoYXIpO1xuICAgICAgY29uc3Qgc3YgPSB0aGlzLnN0YXRpb25WaXN1YWxzLmZpbmQoKHYpID0+IHYuaWQgPT09IHN0YXRpb25JZCk7XG4gICAgICBpZiAoc3YpIHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBzdi5nbG93Q2lyY2xlLFxuICAgICAgICAgIHNjYWxlOiAxLjU1LFxuICAgICAgICAgIGFscGhhOiAwLjcyLFxuICAgICAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICByZXBlYXQ6IDEsXG4gICAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgICAgc3YuZ2xvd0NpcmNsZS5zZXRTY2FsZSgxKTtcbiAgICAgICAgICAgIHN2Lmdsb3dDaXJjbGUuc2V0QWxwaGEoMC4yNCk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRXh0cmEgY2VsZWJyYXRvcnkgY29uZmV0dGkgcG9wcyByaWdodCBhcm91bmQgYm90aCByZXNlYXJjaGVycyFcbiAgICB0aGlzLnNwYXduUGxheWVyQ29uZmV0dGkodGhpcy5wMS54LCB0aGlzLnAxLnkgLSAxMTApO1xuICAgIHRoaXMuc3Bhd25QbGF5ZXJDb25mZXR0aSh0aGlzLnAyLngsIHRoaXMucDIueSAtIDExMCk7XG4gICAgdGhpcy5jZWxlYnJhdGVUaW1lciA9IDIuNDtcblxuICAgIC8vIEJyaWdodCBuZW9uIGVtZXJhbGQgc3VyZ2UgZmxhc2hcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5mbGFzaCgzMjAsIDUyLCAyMTEsIDE1MywgZmFsc2UpO1xuXG4gICAgaWYgKGlzRmluYWwpIHtcbiAgICAgIC8vIEFsc28gYnVyc3QgdGhlIE1hc3RlciBQb3dlciBDb3JlIVxuICAgICAgdGhpcy5zcGF3bkNlbGVicmF0aW9uQnVyc3QoMzE2MCwgRkxPT1JfWSAtIDE0MCwgNSwgJ1x1MjZBMScpO1xuICAgICAgLy8gRGVsYXkgdmljdG9yeSBzY3JlZW4gc2xpZ2h0bHkgc28gcGxheWVyIHNlZXMgZmluYWwgdW5sb2NrIG1lc3NhZ2VcbiAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgxNTAwLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICAgICAgdGhpcy5hY3RpdmVTdGF0aW9uSWQgPSBudWxsO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgndmljdG9yeScpO1xuICAgICAgICAgIHZvaWQgcGxhdGZvcm0uc2F2ZUJlc3RUaW1lKHRoaXMudGltZVJlbWFpbmluZ1NlYyk7XG4gICAgICAgICAgdGhpcy51aS5zeW5jU3RhdGUodGhpcy5nZXRTdGF0ZVNuYXBzaG90KCkpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy51aS5zeW5jU3RhdGUodGhpcy5nZXRTdGF0ZVNuYXBzaG90KCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25QbGF5ZXJDb25mZXR0aSh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHBhbGV0dGUgPSBbMHgzNGQzOTksIDB4MjJkM2VlLCAweGZkZTA0NywgMHhmYjcxODUsIDB4YTc4YmZhLCAweDM4YmRmOF07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNjsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtTWF0aC5QSSAqIDAuOSwgLU1hdGguUEkgKiAwLjEpO1xuICAgICAgY29uc3Qgc3BlZWQgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDExMCwgMjYwKTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICB4OiB4ICsgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xOCwgMTgpLFxuICAgICAgICB5LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nbGUpICogc3BlZWQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmdsZSkgKiBzcGVlZCAtIDQwLFxuICAgICAgICBsaWZlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC45NSwgMS42NSksXG4gICAgICAgIG1heExpZmU6IDEuNjUsXG4gICAgICAgIHJhZGl1czogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDUsIDguNSksXG4gICAgICAgIGNvbG9yOiBwYWxldHRlW2kgJSBwYWxldHRlLmxlbmd0aF0sXG4gICAgICAgIGtpbmQ6ICdjb25mZXR0aScsXG4gICAgICAgIHJvdDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKSxcbiAgICAgICAgdnJvdDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC05LCA5KSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25DZWxlYnJhdGlvbkJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBzdGF0aW9uSWQ6IG51bWJlciwgY29kZUNoYXI6IHN0cmluZyk6IHZvaWQge1xuICAgIC8vIERvdWJsZSBleHBhbmRpbmcgc2hvY2t3YXZlIHJpbmdzIChlbWVyYWxkICsgY3lhbilcbiAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgdng6IDAsXG4gICAgICB2eTogMCxcbiAgICAgIGxpZmU6IDAuODUsXG4gICAgICBtYXhMaWZlOiAwLjg1LFxuICAgICAgcmFkaXVzOiAxOCxcbiAgICAgIGNvbG9yOiAweDM0ZDM5OSxcbiAgICAgIGtpbmQ6ICdyaW5nJyxcbiAgICB9KTtcbiAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgdng6IDAsXG4gICAgICB2eTogMCxcbiAgICAgIGxpZmU6IDAuNjUsXG4gICAgICBtYXhMaWZlOiAwLjY1LFxuICAgICAgcmFkaXVzOiA4LFxuICAgICAgY29sb3I6IDB4MjJkM2VlLFxuICAgICAga2luZDogJ3JpbmcnLFxuICAgIH0pO1xuXG4gICAgLy8gNDQgYnJpZ2h0IGNlbGVicmF0b3J5IHNwYXJrcyArIDI4IGZsdXR0ZXJpbmcgY29uZmV0dGkgcGllY2VzXG4gICAgY29uc3QgcGFsZXR0ZSA9IFsweDM0ZDM5OSwgMHgyMmQzZWUsIDB4ZmRlMDQ3LCAweDY3ZThmOSwgMHhhN2YzZDAsIDB4ZmI3MTg1LCAweGMwODRmY107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0NDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IChNYXRoLlBJICogMiAqIGkpIC8gNDQgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjI7XG4gICAgICBjb25zdCBzcGVlZCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMTAwLCAzMjApO1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHgsXG4gICAgICAgIHksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gNzUsXG4gICAgICAgIGxpZmU6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjcsIDEuNDUpLFxuICAgICAgICBtYXhMaWZlOiAxLjQ1LFxuICAgICAgICByYWRpdXM6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigzLjUsIDcuNSksXG4gICAgICAgIGNvbG9yOiBwYWxldHRlW2kgJSBwYWxldHRlLmxlbmd0aF0sXG4gICAgICAgIGtpbmQ6ICdzcGFyaycsXG4gICAgICB9KTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyODsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtTWF0aC5QSSAqIDAuOTUsIC1NYXRoLlBJICogMC4wNSk7XG4gICAgICBjb25zdCBzcGVlZCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMTIwLCAzMTApO1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHg6IHggKyBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTI2LCAyNiksXG4gICAgICAgIHk6IHkgLSAyMCxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZ2xlKSAqIHNwZWVkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nbGUpICogc3BlZWQgLSA1MCxcbiAgICAgICAgbGlmZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuMSwgMS44NSksXG4gICAgICAgIG1heExpZmU6IDEuODUsXG4gICAgICAgIHJhZGl1czogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDUuNSwgOSksXG4gICAgICAgIGNvbG9yOiBwYWxldHRlWyhpICogMikgJSBwYWxldHRlLmxlbmd0aF0sXG4gICAgICAgIGtpbmQ6ICdjb25mZXR0aScsXG4gICAgICAgIHJvdDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKSxcbiAgICAgICAgdnJvdDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xMCwgMTApLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUmlzaW5nIGNlbGVicmF0b3J5IHBvcHVwIHRleHQgaW4td29ybGQgd2l0aCBib3VuY3kgc2NhbGUtaW5cbiAgICBjb25zdCBoeXBlID0gQ0VMRUJSQVRJT05fQ0FMTE9VVFNbKHN0YXRpb25JZCAtIDEpICUgQ0VMRUJSQVRJT05fQ0FMTE9VVFMubGVuZ3RoXTtcbiAgICBjb25zdCBsYWJlbCA9XG4gICAgICBjb2RlQ2hhciA9PT0gJ1x1MjZBMSdcbiAgICAgICAgPyAnXHUyNkExIE1BU1RFUiBQT1dFUiBDT1JFIE9OTElORSEnXG4gICAgICAgIDogYCR7aHlwZX0gIENPREU6IFsgJHtjb2RlQ2hhcn0gXWA7XG4gICAgY29uc3QgcG9wdXBTdGFydFkgPSBNYXRoLm1pbih5IC0gMjIwLCBGTE9PUl9ZIC0gMzQwKTtcbiAgICBjb25zdCBwb3B1cCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCBwb3B1cFN0YXJ0WSwgbGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmVmMDhhJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg1LCAzNiwgMzQsIDAuOTYpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxOCwgeTogOSB9LFxuICAgICAgICBzaGFkb3c6IHsgb2Zmc2V0WDogMCwgb2Zmc2V0WTogMiwgY29sb3I6ICcjMDAwMDAwJywgYmx1cjogNiwgZmlsbDogdHJ1ZSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldFNjYWxlKDAuNjUpXG4gICAgICAuc2V0RGVwdGgoMTgpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHBvcHVwLFxuICAgICAgc2NhbGU6IDEuMDYsXG4gICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcG9wdXAsXG4gICAgICB5OiBwb3B1cFN0YXJ0WSAtIDk1LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkZWxheTogNDUwLFxuICAgICAgZHVyYXRpb246IDIxMDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwb3B1cC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQW1iaWVudE1vdGUoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBlbmVyZ2l6ZWRSYXRpbyA9IHRoaXMuc29sdmVkU3RhdGlvbnMubGVuZ3RoIC8gU1RBVElPTlMubGVuZ3RoO1xuICAgIGNvbnN0IGNvbG9yID0gTWF0aC5yYW5kb20oKSA8IGVuZXJnaXplZFJhdGlvID8gMHgzNGQzOTkgOiAweDIyZDNlZTtcbiAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTIsIDEyKSxcbiAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTI4LCAtMTIpLFxuICAgICAgbGlmZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDIuNSwgNS4yKSxcbiAgICAgIG1heExpZmU6IDUuMixcbiAgICAgIHJhZGl1czogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDIsIDQpLFxuICAgICAgY29sb3IsXG4gICAgICBraW5kOiAnbW90ZScsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRm9vdHN0ZXBEdXN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICB4OiB4ICsgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC04LCA4KSxcbiAgICAgICAgeTogeSAtIDQsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTMyLCAzMiksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTM4LCAtMTIpLFxuICAgICAgICBsaWZlOiAwLjM1LFxuICAgICAgICBtYXhMaWZlOiAwLjM1LFxuICAgICAgICByYWRpdXM6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigyLjUsIDQuNSksXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBraW5kOiAnZHVzdCcsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgb25Xcm9uZ0F0dGVtcHQoKTogdm9pZCB7XG4gICAgdGhpcy50b3RhbEF0dGVtcHRzICs9IDE7XG4gICAgdGhpcy50aW1lUmVtYWluaW5nU2VjID0gTWF0aC5tYXgoMCwgdGhpcy50aW1lUmVtYWluaW5nU2VjIC0gMTApO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnZXJyb3InKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxODAsIDAuMDA0KTtcbiAgICB0aGlzLnVpLnN5bmNTdGF0ZSh0aGlzLmdldFN0YXRlU25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgb25UZXJtaW5hbENsb3NlZCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVN0YXRpb25JZCA9IG51bGw7XG4gICAgdGhpcy51aS5zeW5jU3RhdGUodGhpcy5nZXRTdGF0ZVNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIG9wZW5TdGF0aW9uKHN0YXRpb25JZDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLmFjdGl2ZVN0YXRpb25JZCA9IHN0YXRpb25JZDtcbiAgICB0aGlzLnAxVGFyZ2V0WCA9IG51bGw7XG4gICAgdGhpcy5wMUF1dG9PcGVuU3RhdGlvbiA9IG51bGw7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdvcGVuJyk7XG5cbiAgICAvLyBRdWljayB0YWN0aWxlIGludGVyYWN0aW9uIHB1bHNlIG9uIHRoZSBuZWFyZXN0IHJlc2VhcmNoZXJcbiAgICBjb25zdCBzdCA9IFNUQVRJT05TLmZpbmQoKHMpID0+IHMuaWQgPT09IHN0YXRpb25JZCk7XG4gICAgaWYgKHN0KSB7XG4gICAgICBjb25zdCB0YXJnZXRQbGF5ZXIgPVxuICAgICAgICBNYXRoLmFicyh0aGlzLnAxLnggLSBzdC53b3JsZFgpIDw9IE1hdGguYWJzKHRoaXMucDIueCAtIHN0LndvcmxkWCkgPyB0aGlzLnAxIDogdGhpcy5wMjtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHRhcmdldFBsYXllcixcbiAgICAgICAgc2NhbGVZOiBQTEFZRVJfQkFTRV9TQ0FMRSAqIDEuMDksXG4gICAgICAgIHNjYWxlWDogUExBWUVSX0JBU0VfU0NBTEUgKiAwLjk0LFxuICAgICAgICBkdXJhdGlvbjogMTEwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGNvbnN0IGNvb3BCb29zdCA9XG4gICAgICAhIXN0ICYmXG4gICAgICBNYXRoLmFicyh0aGlzLnAxLnggLSBzdC53b3JsZFgpIDw9IElOVEVSQUNUX1JBRElVUyArIDQwICYmXG4gICAgICBNYXRoLmFicyh0aGlzLnAyLnggLSBzdC53b3JsZFgpIDw9IElOVEVSQUNUX1JBRElVUyArIDQwO1xuICAgIHRoaXMudWkub3BlblRlcm1pbmFsKHN0YXRpb25JZCwgdGhpcy5zb2x2ZWRTdGF0aW9ucywgY29vcEJvb3N0KTtcbiAgICB0aGlzLnVpLnN5bmNTdGF0ZSh0aGlzLmdldFN0YXRlU25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hTdGF0aW9uVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBuZXh0SWQgPSB0aGlzLnNvbHZlZFN0YXRpb25zLmxlbmd0aCArIDE7XG4gICAgdGhpcy5zdGF0aW9uVmlzdWFscy5mb3JFYWNoKChzdikgPT4ge1xuICAgICAgY29uc3Qgc29sdmVkID0gdGhpcy5zb2x2ZWRTdGF0aW9ucy5pbmNsdWRlcyhzdi5pZCk7XG4gICAgICBjb25zdCBpc05leHQgPSBzdi5pZCA9PT0gbmV4dElkO1xuICAgICAgc3Yuc3ByaXRlLnNldEZyYW1lKHNvbHZlZCB8fCBpc05leHQgPyAxIDogMCk7XG4gICAgICBzdi5nbG93Q2lyY2xlLnNldEZpbGxTdHlsZShcbiAgICAgICAgc29sdmVkID8gMHgzNGQzOTkgOiBpc05leHQgPyAweDIyZDNlZSA6IDB4ZjU5ZTBiLFxuICAgICAgICBzb2x2ZWQgPyAwLjI0IDogaXNOZXh0ID8gMC4xOCA6IDAuMDZcbiAgICAgICk7XG4gICAgICBzdi5sYWJlbEJnLnNldFN0cm9rZVN0eWxlKDIuNSwgc29sdmVkID8gMHgzNGQzOTkgOiBpc05leHQgPyAweDIyZDNlZSA6IDB4NjQ3NDhiLCAwLjk1KTtcbiAgICAgIHN2LmxhYmVsVGV4dC5zZXRDb2xvcihzb2x2ZWQgPyAnI2E3ZjNkMCcgOiBpc05leHQgPyAnI2ZmZmZmZicgOiAnIzk0YTNiOCcpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgc29sdmVkQ291bnQgPSB0aGlzLnNvbHZlZFN0YXRpb25zLmxlbmd0aDtcbiAgICBpZiAoc29sdmVkQ291bnQgPj0gU1RBVElPTlMubGVuZ3RoKSB7XG4gICAgICB0aGlzLmNvcmVTdWJMYWJlbC5zZXRUZXh0KCdcdTI2QTEgQUxMIDUgU1RBVElPTlMgT05MSU5FIScpO1xuICAgICAgdGhpcy5jb3JlU3ViTGFiZWwuc2V0Q29sb3IoJyM2ZWU3YjcnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb3JlU3ViTGFiZWwuc2V0VGV4dChgJHtzb2x2ZWRDb3VudH0gLyA1IFNUQVRJT05TIE9OTElORWApO1xuICAgICAgdGhpcy5jb3JlU3ViTGFiZWwuc2V0Q29sb3IoJyNmZGU2OGEnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYW5pbUNsb2NrICs9IGR0O1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIC8vIENvdW50ZG93biB0aW1lclxuICAgICAgdGhpcy50aW1lUmVtYWluaW5nU2VjID0gTWF0aC5tYXgoMCwgdGhpcy50aW1lUmVtYWluaW5nU2VjIC0gZHQpO1xuICAgICAgaWYgKHRoaXMudGltZVJlbWFpbmluZ1NlYyA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5hY3RpdmVTdGF0aW9uSWQgPSBudWxsO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Vycm9yJyk7XG4gICAgICAgIHRoaXMudWkuc3luY1N0YXRlKHRoaXMuZ2V0U3RhdGVTbmFwc2hvdCgpKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBUaWNrIHRlcm1pbmFsIGxvY2tvdXQgYmFyXG4gICAgICB0aGlzLnVpLnRpY2tMb2Nrb3V0KGR0KTtcblxuICAgICAgLy8gUGVyaW9kaWMgcG93ZXIgZmx1Y3R1YXRpb25zIChmYWlyZXIgdGltaW5nICsgd2FybmluZylcbiAgICAgIHRoaXMudXBkYXRlUG93ZXJGbHVjdHVhdGlvbnMoZHQpO1xuXG4gICAgICAvLyBNb3ZlbWVudCAmIGludGVyYWN0aW9uIHdoZW4gbW9kYWwgaXMgY2xvc2VkXG4gICAgICBpZiAodGhpcy5hY3RpdmVTdGF0aW9uSWQgPT09IG51bGwgJiYgIXRoaXMudWkuaXNWb2NhYk9wZW4oKSkge1xuICAgICAgICB0aGlzLnVwZGF0ZVBsYXllcnMoZHQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5wMU1vdmluZyA9IGZhbHNlO1xuICAgICAgICB0aGlzLnAyTW92aW5nID0gZmFsc2U7XG4gICAgICAgIHRoaXMuc2V0UGxheWVySWRsZSh0aGlzLnAxLCAncDFfaWRsZScpO1xuICAgICAgICB0aGlzLnNldFBsYXllcklkbGUodGhpcy5wMiwgJ3AyX2lkbGUnKTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5hbmltYXRlQ2hhcmFjdGVycyhkdCk7XG4gICAgICB0aGlzLnVpLnN5bmNTdGF0ZSh0aGlzLmdldFN0YXRlU25hcHNob3QoKSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgLy8gR2VudGxlIGxpdmluZyBsYWIgY2FtZXJhIHBhbiBvbiB0aXRsZSBzY3JlZW5cbiAgICAgIGNvbnN0IGNhbVggPSAxMjAgKyBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDAuMjIpICogMTIwO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IGNhbVg7XG4gICAgICB0aGlzLmFuaW1hdGVDaGFyYWN0ZXJzKGR0KTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZUNhbWVyYShkdCk7XG4gICAgdGhpcy51cGRhdGVQYXJ0aWNsZXMoZHQpO1xuICAgIHRoaXMuZHJhd0NpcmN1aXRXaXJlcygpO1xuICAgIHRoaXMuZHJhd1Rlcm1pbmFsU2NyZWVucygpO1xuICAgIHRoaXMuZHJhd1BhcnRpY2xlc0FuZENvcmVGeCgpO1xuICAgIHRoaXMuZHJhd0ZsdWN0dWF0aW9uTGlnaHRpbmcoKTtcbiAgICB0aGlzLnVwZGF0ZVN0YXRpb25Qcm9tcHRzKCk7XG4gICAgdGhpcy51cGRhdGVEaXJlY3Rpb25hbEd1aWRlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQb3dlckZsdWN0dWF0aW9ucyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gUGF1c2UgZmx1Y3R1YXRpb24gY291bnRkb3duIHdoaWxlIGEgdGVybWluYWwgbW9kYWwgaXMgb3BlbiBzbyBwbGF5ZXJzIGFyZW4ndCBhbWJ1c2hlZCBtaWQtcHV6emxlXG4gICAgaWYgKHRoaXMuYWN0aXZlU3RhdGlvbklkICE9PSBudWxsICYmICF0aGlzLmZsdWN0dWF0aW9uQWN0aXZlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZmx1Y3R1YXRpb25BY3RpdmUpIHtcbiAgICAgIHRoaXMuZmx1Y3R1YXRpb25SZW1haW5pbmcgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5mbHVjdHVhdGlvblJlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgIHRoaXMuZmx1Y3R1YXRpb25BY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5mbHVjdHVhdGlvbldhcm5pbmcgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5mbHVjdHVhdGlvbldhcm5pbmdTZWMgPSAwO1xuICAgICAgICB0aGlzLmZsdWN0dWF0aW9uVGltZXIgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKEZMVUNUVUFUSU9OX01JTl9JTlRFUlZBTCwgRkxVQ1RVQVRJT05fTUFYX0lOVEVSVkFMKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZmx1Y3R1YXRpb25XYXJuaW5nKSB7XG4gICAgICB0aGlzLmZsdWN0dWF0aW9uV2FybmluZ1NlYyAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmZsdWN0dWF0aW9uV2FybmluZ1NlYyA8PSAwKSB7XG4gICAgICAgIHRoaXMuZmx1Y3R1YXRpb25XYXJuaW5nID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZmx1Y3R1YXRpb25XYXJuaW5nU2VjID0gMDtcbiAgICAgICAgdGhpcy50cmlnZ2VyRmx1Y3R1YXRpb24oKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mbHVjdHVhdGlvblRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuZmx1Y3R1YXRpb25UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZmx1Y3R1YXRpb25XYXJuaW5nID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5mbHVjdHVhdGlvbldhcm5pbmdTZWMgPSBGTFVDVFVBVElPTl9XQVJOSU5HX1NFQztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckZsdWN0dWF0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMuZmx1Y3R1YXRpb25XYXJuaW5nID0gZmFsc2U7XG4gICAgdGhpcy5mbHVjdHVhdGlvbldhcm5pbmdTZWMgPSAwO1xuICAgIHRoaXMuZmx1Y3R1YXRpb25BY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMuZmx1Y3R1YXRpb25SZW1haW5pbmcgPSBGTFVDVFVBVElPTl9EVVJBVElPTl9TRUM7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdmbHVjdHVhdGlvbicpO1xuICAgIHRoaXMuYXVkaW8ucGxheUVtZXJnZW5jeUFsYXJtKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllcnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgc3VwcG9ydCAocGFkIDAgLT4gUDEsIHBhZCAxIC0+IFAyKVxuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IGdwMCA9IHBhZHNbMF07XG4gICAgY29uc3QgZ3AxID0gcGFkc1sxXTtcblxuICAgIC8vIFAxIGhvcml6b250YWwgbW92ZW1lbnQgKEEvRCBvciB0b3VjaCB0YXJnZXQgb3IgR2FtZXBhZCAwKVxuICAgIGxldCB2eDEgPSAwO1xuICAgIGlmICh0aGlzLmtleXMuYS5pc0Rvd24pIHZ4MSAtPSAxO1xuICAgIGlmICh0aGlzLmtleXMuZC5pc0Rvd24pIHZ4MSArPSAxO1xuICAgIGlmIChncDAgJiYgTWF0aC5hYnMoZ3AwLmF4ZXNbMF0gPz8gMCkgPiAwLjI1KSB2eDEgPSBNYXRoLnNpZ24oZ3AwLmF4ZXNbMF0pO1xuXG4gICAgaWYgKHZ4MSAhPT0gMCkge1xuICAgICAgdGhpcy5wMVRhcmdldFggPSBudWxsO1xuICAgICAgdGhpcy5wMUF1dG9PcGVuU3RhdGlvbiA9IG51bGw7XG4gICAgfSBlbHNlIGlmICh0aGlzLnAxVGFyZ2V0WCAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgZGlmZiA9IHRoaXMucDFUYXJnZXRYIC0gdGhpcy5wMS54O1xuICAgICAgaWYgKE1hdGguYWJzKGRpZmYpID4gMTApIHtcbiAgICAgICAgdngxID0gTWF0aC5zaWduKGRpZmYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5wMVRhcmdldFggPSBudWxsO1xuICAgICAgICBpZiAodGhpcy5wMUF1dG9PcGVuU3RhdGlvbiAhPT0gbnVsbCkge1xuICAgICAgICAgIGNvbnN0IG9wZW5JZCA9IHRoaXMucDFBdXRvT3BlblN0YXRpb247XG4gICAgICAgICAgdGhpcy5wMUF1dG9PcGVuU3RhdGlvbiA9IG51bGw7XG4gICAgICAgICAgdGhpcy5vcGVuU3RhdGlvbihvcGVuSWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUDIgaG9yaXpvbnRhbCBtb3ZlbWVudCAoTGVmdC9SaWdodCBvciBHYW1lcGFkIDEpXG4gICAgbGV0IHZ4MiA9IDA7XG4gICAgaWYgKHRoaXMua2V5cy5sZWZ0LmlzRG93bikgdngyIC09IDE7XG4gICAgaWYgKHRoaXMua2V5cy5yaWdodC5pc0Rvd24pIHZ4MiArPSAxO1xuICAgIGlmIChncDEgJiYgTWF0aC5hYnMoZ3AxLmF4ZXNbMF0gPz8gMCkgPiAwLjI1KSB2eDIgPSBNYXRoLnNpZ24oZ3AxLmF4ZXNbMF0pO1xuXG4gICAgdGhpcy5wMU1vdmluZyA9IHZ4MSAhPT0gMDtcbiAgICB0aGlzLnAyTW92aW5nID0gdngyICE9PSAwO1xuXG4gICAgLy8gQXBwbHkgbW92ZW1lbnRcbiAgICBpZiAodngxICE9PSAwKSB7XG4gICAgICB0aGlzLnAxLnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnAxLnggKyB2eDEgKiBNT1ZFX1NQRUVEICogZHQsIDcwLCBXT1JMRF9XSURUSCAtIDEyMCk7XG4gICAgICB0aGlzLnAxRmFjaW5nID0gdngxID4gMCA/ICdyaWdodCcgOiAnbGVmdCc7XG4gICAgICB0aGlzLnAxLnNldEZsaXBYKHRoaXMucDFGYWNpbmcgPT09ICdsZWZ0Jyk7XG4gICAgICB0aGlzLnAxV2Fsa1BoYXNlICs9IGR0ICogMTM7XG4gICAgICBpZiAodGhpcy5wMS5hbmltcy5jdXJyZW50QW5pbT8ua2V5ICE9PSAncDFfd2Fsa19hbmltJykge1xuICAgICAgICB0aGlzLnAxLnBsYXkoJ3AxX3dhbGtfYW5pbScpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNldFBsYXllcklkbGUodGhpcy5wMSwgJ3AxX2lkbGUnKTtcbiAgICB9XG5cbiAgICBpZiAodngyICE9PSAwKSB7XG4gICAgICB0aGlzLnAyLnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnAyLnggKyB2eDIgKiBNT1ZFX1NQRUVEICogZHQsIDcwLCBXT1JMRF9XSURUSCAtIDEyMCk7XG4gICAgICB0aGlzLnAyRmFjaW5nID0gdngyID4gMCA/ICdyaWdodCcgOiAnbGVmdCc7XG4gICAgICB0aGlzLnAyLnNldEZsaXBYKHRoaXMucDJGYWNpbmcgPT09ICdsZWZ0Jyk7XG4gICAgICB0aGlzLnAyV2Fsa1BoYXNlICs9IGR0ICogMTM7XG4gICAgICBpZiAodGhpcy5wMi5hbmltcy5jdXJyZW50QW5pbT8ua2V5ICE9PSAncDJfd2Fsa19hbmltJykge1xuICAgICAgICB0aGlzLnAyLnBsYXkoJ3AyX3dhbGtfYW5pbScpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNldFBsYXllcklkbGUodGhpcy5wMiwgJ3AyX2lkbGUnKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgZm9vdHN0ZXAgYXVkaW8gKyBmbG9vciBkdXN0IHB1ZmZzXG4gICAgaWYgKHZ4MSAhPT0gMCB8fCB2eDIgIT09IDApIHtcbiAgICAgIHRoaXMuc3RlcENvb2xkb3duIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3RlcENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzdGVwJyk7XG4gICAgICAgIHRoaXMuc3RlcENvb2xkb3duID0gMC4yODtcbiAgICAgIH1cbiAgICAgIHRoaXMuZHVzdENvb2xkb3duIC09IGR0O1xuICAgICAgaWYgKHRoaXMuZHVzdENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgaWYgKHZ4MSAhPT0gMCkgdGhpcy5zcGF3bkZvb3RzdGVwRHVzdCh0aGlzLnAxLngsIEZMT09SX1kgKyA0LCAweDM4YmRmOCk7XG4gICAgICAgIGlmICh2eDIgIT09IDApIHRoaXMuc3Bhd25Gb290c3RlcER1c3QodGhpcy5wMi54LCBGTE9PUl9ZICsgNCwgMHhmYmJmMjQpO1xuICAgICAgICB0aGlzLmR1c3RDb29sZG93biA9IDAuMTg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUDEgaW50ZXJhY3QgKEUgLyBTcGFjZSAvIEdhbWVwYWQgMCBidXR0b24gMClcbiAgICBjb25zdCBncDBJbnRlcmFjdCA9ICEhKGdwMCAmJiBncDAuYnV0dG9uc1swXT8ucHJlc3NlZCk7XG4gICAgY29uc3QgcDFQcmVzc2VkID1cbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleXMuZSkgfHxcbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleXMuc3BhY2UpIHx8XG4gICAgICAoZ3AwSW50ZXJhY3QgJiYgIXRoaXMucHJldkdhbWVwYWRJbnRlcmFjdFswXSk7XG4gICAgdGhpcy5wcmV2R2FtZXBhZEludGVyYWN0WzBdID0gZ3AwSW50ZXJhY3Q7XG5cbiAgICBpZiAocDFQcmVzc2VkKSB7XG4gICAgICBjb25zdCBuZWFyID0gdGhpcy5maW5kTmVhcmVzdFN0YXRpb24odGhpcy5wMS54KTtcbiAgICAgIGlmIChuZWFyICE9PSBudWxsKSB0aGlzLm9wZW5TdGF0aW9uKG5lYXIpO1xuICAgIH1cblxuICAgIC8vIFAyIGludGVyYWN0IChFbnRlciAvIFNoaWZ0IC8gR2FtZXBhZCAxIGJ1dHRvbiAwKVxuICAgIGNvbnN0IGdwMUludGVyYWN0ID0gISEoZ3AxICYmIGdwMS5idXR0b25zWzBdPy5wcmVzc2VkKTtcbiAgICBjb25zdCBwMlByZXNzZWQgPVxuICAgICAgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5cy5lbnRlcikgfHxcbiAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleXMuc2hpZnQpIHx8XG4gICAgICAoZ3AxSW50ZXJhY3QgJiYgIXRoaXMucHJldkdhbWVwYWRJbnRlcmFjdFsxXSk7XG4gICAgdGhpcy5wcmV2R2FtZXBhZEludGVyYWN0WzFdID0gZ3AxSW50ZXJhY3Q7XG5cbiAgICBpZiAocDJQcmVzc2VkKSB7XG4gICAgICBjb25zdCBuZWFyID0gdGhpcy5maW5kTmVhcmVzdFN0YXRpb24odGhpcy5wMi54KTtcbiAgICAgIGlmIChuZWFyICE9PSBudWxsKSB0aGlzLm9wZW5TdGF0aW9uKG5lYXIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZUNoYXJhY3RlcnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGJhc2VZID0gRkxPT1JfWSArIDY7XG4gICAgbGV0IGNlbGViSG9wMSA9IDA7XG4gICAgbGV0IGNlbGViSG9wMiA9IDA7XG4gICAgbGV0IGNlbGViUm90MSA9IDA7XG4gICAgbGV0IGNlbGViUm90MiA9IDA7XG5cbiAgICBpZiAodGhpcy5jZWxlYnJhdGVUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuY2VsZWJyYXRlVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmNlbGVicmF0ZVRpbWVyIC0gZHQpO1xuICAgICAgY29uc3QgdCA9IHRoaXMuYW5pbUNsb2NrICogMTE7XG4gICAgICBjZWxlYkhvcDEgPSBNYXRoLmFicyhNYXRoLnNpbih0KSkgKiAyNjtcbiAgICAgIGNlbGViSG9wMiA9IE1hdGguYWJzKE1hdGguc2luKHQgKyAwLjkpKSAqIDI2O1xuICAgICAgY2VsZWJSb3QxID0gTWF0aC5zaW4odCkgKiAwLjA4O1xuICAgICAgY2VsZWJSb3QyID0gTWF0aC5zaW4odCArIDAuOSkgKiAwLjA4O1xuXG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IGR0ICogMTQpIHtcbiAgICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgICAgeDogdGhpcy5wMS54ICsgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0yNCwgMjQpLFxuICAgICAgICAgIHk6IHRoaXMucDEueSAtIFBoYXNlci5NYXRoLkZsb2F0QmV0d2Vlbig2MCwgMTUwKSxcbiAgICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0yNSwgMjUpLFxuICAgICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTgwLCAtMzUpLFxuICAgICAgICAgIGxpZmU6IDAuNTUsXG4gICAgICAgICAgbWF4TGlmZTogMC41NSxcbiAgICAgICAgICByYWRpdXM6IDQsXG4gICAgICAgICAgY29sb3I6IDB4ZmRlMDQ3LFxuICAgICAgICAgIGtpbmQ6ICdzcGFyaycsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICB4OiB0aGlzLnAyLnggKyBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTI0LCAyNCksXG4gICAgICAgICAgeTogdGhpcy5wMi55IC0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDYwLCAxNTApLFxuICAgICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTI1LCAyNSksXG4gICAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtODAsIC0zNSksXG4gICAgICAgICAgbGlmZTogMC41NSxcbiAgICAgICAgICBtYXhMaWZlOiAwLjU1LFxuICAgICAgICAgIHJhZGl1czogNCxcbiAgICAgICAgICBjb2xvcjogMHgzNGQzOTksXG4gICAgICAgICAga2luZDogJ3NwYXJrJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUDEgcHJvY2VkdXJhbCBib2IgKyBpZGxlIGJyZWF0aGluZ1xuICAgIGlmICh0aGlzLnAxTW92aW5nKSB7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLmFicyhNYXRoLnNpbih0aGlzLnAxV2Fsa1BoYXNlKSkgKiA3O1xuICAgICAgY29uc3Qgc3F1YXNoID0gTWF0aC5zaW4odGhpcy5wMVdhbGtQaGFzZSAqIDIpICogMC4wMztcbiAgICAgIHRoaXMucDEueSA9IGJhc2VZIC0gYm9iIC0gY2VsZWJIb3AxO1xuICAgICAgdGhpcy5wMS5zZXRTY2FsZShQTEFZRVJfQkFTRV9TQ0FMRSAqICgxIC0gc3F1YXNoKSwgUExBWUVSX0JBU0VfU0NBTEUgKiAoMSArIHNxdWFzaCkpO1xuICAgICAgdGhpcy5wMS5zZXRSb3RhdGlvbigodGhpcy5wMUZhY2luZyA9PT0gJ3JpZ2h0JyA/IDAuMDM1IDogLTAuMDM1KSArIGNlbGViUm90MSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGJyZWF0aGUgPSBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDMuMCkgKiAwLjAyNDtcbiAgICAgIHRoaXMucDEueSA9IGJhc2VZIC0gY2VsZWJIb3AxO1xuICAgICAgdGhpcy5wMS5zZXRTY2FsZShQTEFZRVJfQkFTRV9TQ0FMRSAqICgxIC0gYnJlYXRoZSAqIDAuNTUpLCBQTEFZRVJfQkFTRV9TQ0FMRSAqICgxICsgYnJlYXRoZSkpO1xuICAgICAgdGhpcy5wMS5zZXRSb3RhdGlvbihjZWxlYlJvdDEpO1xuICAgIH1cblxuICAgIC8vIFAyIHByb2NlZHVyYWwgYm9iICsgaWRsZSBicmVhdGhpbmcgKHNsaWdodGx5IHBoYXNlLXNoaWZ0ZWQgZm9yIG5hdHVyYWwgZmVlbClcbiAgICBpZiAodGhpcy5wMk1vdmluZykge1xuICAgICAgY29uc3QgYm9iID0gTWF0aC5hYnMoTWF0aC5zaW4odGhpcy5wMldhbGtQaGFzZSkpICogNztcbiAgICAgIGNvbnN0IHNxdWFzaCA9IE1hdGguc2luKHRoaXMucDJXYWxrUGhhc2UgKiAyKSAqIDAuMDM7XG4gICAgICB0aGlzLnAyLnkgPSBiYXNlWSAtIGJvYiAtIGNlbGViSG9wMjtcbiAgICAgIHRoaXMucDIuc2V0U2NhbGUoUExBWUVSX0JBU0VfU0NBTEUgKiAoMSAtIHNxdWFzaCksIFBMQVlFUl9CQVNFX1NDQUxFICogKDEgKyBzcXVhc2gpKTtcbiAgICAgIHRoaXMucDIuc2V0Um90YXRpb24oKHRoaXMucDJGYWNpbmcgPT09ICdyaWdodCcgPyAwLjAzNSA6IC0wLjAzNSkgKyBjZWxlYlJvdDIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBicmVhdGhlID0gTWF0aC5zaW4odGhpcy5hbmltQ2xvY2sgKiAzLjAgKyAxLjQpICogMC4wMjQ7XG4gICAgICB0aGlzLnAyLnkgPSBiYXNlWSAtIGNlbGViSG9wMjtcbiAgICAgIHRoaXMucDIuc2V0U2NhbGUoUExBWUVSX0JBU0VfU0NBTEUgKiAoMSAtIGJyZWF0aGUgKiAwLjU1KSwgUExBWUVSX0JBU0VfU0NBTEUgKiAoMSArIGJyZWF0aGUpKTtcbiAgICAgIHRoaXMucDIuc2V0Um90YXRpb24oY2VsZWJSb3QyKTtcbiAgICB9XG5cbiAgICB0aGlzLnAxVGFnLnNldFBvc2l0aW9uKHRoaXMucDEueCwgdGhpcy5wMS55IC0gMTk2KTtcbiAgICB0aGlzLnAyVGFnLnNldFBvc2l0aW9uKHRoaXMucDIueCwgdGhpcy5wMi55IC0gMTk2KTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0UGxheWVySWRsZShzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUsIGlkbGVLZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmIChzcHJpdGUuYW5pbXMuaXNQbGF5aW5nKSB7XG4gICAgICBzcHJpdGUuc3RvcCgpO1xuICAgIH1cbiAgICBpZiAoc3ByaXRlLnRleHR1cmUua2V5ICE9PSBpZGxlS2V5KSB7XG4gICAgICBzcHJpdGUuc2V0VGV4dHVyZShpZGxlS2V5KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmROZWFyZXN0U3RhdGlvbih4OiBudW1iZXIpOiBudW1iZXIgfCBudWxsIHtcbiAgICBsZXQgYmVzdElkOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSBJTlRFUkFDVF9SQURJVVM7XG4gICAgZm9yIChjb25zdCBzdCBvZiBTVEFUSU9OUykge1xuICAgICAgY29uc3QgZCA9IE1hdGguYWJzKHggLSBzdC53b3JsZFgpO1xuICAgICAgaWYgKGQgPD0gYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBiZXN0SWQgPSBzdC5pZDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3RJZDtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHJldHVybjtcbiAgICBjb25zdCBtaWRYID0gKHRoaXMucDEueCArIHRoaXMucDIueCkgKiAwLjU7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgY29uc3Qgdmlld1cgPSBjYW0ud2lkdGggLyBjYW0uem9vbTtcbiAgICBjb25zdCB0YXJnZXRTY3JvbGxYID0gUGhhc2VyLk1hdGguQ2xhbXAobWlkWCAtIHZpZXdXICogMC41LCAwLCBNYXRoLm1heCgwLCBXT1JMRF9XSURUSCAtIHZpZXdXKSk7XG4gICAgY2FtLnNjcm9sbFggPSBQaGFzZXIuTWF0aC5MaW5lYXIoY2FtLnNjcm9sbFgsIHRhcmdldFNjcm9sbFgsIE1hdGgubWluKDEsIGR0ICogNikpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYXJ0aWNsZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIFNwYXduIGFtYmllbnQgZmxvYXRpbmcgbW90ZXMgc3RlYWRpbHlcbiAgICB0aGlzLmFtYmllbnRTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmFtYmllbnRTcGF3blRpbWVyIDw9IDAgJiYgdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIDwgOTUpIHtcbiAgICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgICAgY29uc3Qgdmlld1cgPSBjYW0ud2lkdGggLyBjYW0uem9vbTtcbiAgICAgIGNvbnN0IHNwYXduWCA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgICBjYW0uc2Nyb2xsWCArIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtODAsIHZpZXdXICsgODApLFxuICAgICAgICA2MCxcbiAgICAgICAgV09STERfV0lEVEggLSA4MFxuICAgICAgKTtcbiAgICAgIHRoaXMuc3Bhd25BbWJpZW50TW90ZShzcGF3blgsIEZMT09SX1kgLSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMTAsIDEyMCkpO1xuICAgICAgdGhpcy5hbWJpZW50U3Bhd25UaW1lciA9IDAuMTg7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAocC5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5wYXJ0aWNsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChwLmtpbmQgPT09ICdyaW5nJykge1xuICAgICAgICBwLnJhZGl1cyArPSBkdCAqIDIzMDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICAgIGlmIChwLmtpbmQgPT09ICdzcGFyaycpIHtcbiAgICAgICAgICBwLnZ5ICs9IDI2MCAqIGR0OyAvLyBnZW50bGUgZ3Jhdml0eSBhcmNcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NpcmN1aXRXaXJlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5jaXJjdWl0R3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3Qgd2lyZVkgPSBGTE9PUl9ZIC0gMTI7XG4gICAgY29uc3Qgbm9kZXMgPSBbLi4uU1RBVElPTlMubWFwKChzKSA9PiBzLndvcmxkWCksIENPUkVfWF07XG4gICAgY29uc3QgbmV4dElkID0gdGhpcy5zb2x2ZWRTdGF0aW9ucy5sZW5ndGggKyAxO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBub2Rlcy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IHgxID0gbm9kZXNbaV07XG4gICAgICBjb25zdCB4MiA9IG5vZGVzW2kgKyAxXTtcbiAgICAgIGNvbnN0IHN0YXRpb25JZCA9IGkgKyAxO1xuICAgICAgY29uc3QgZW5lcmdpemVkID0gdGhpcy5zb2x2ZWRTdGF0aW9ucy5pbmNsdWRlcyhzdGF0aW9uSWQpO1xuICAgICAgY29uc3QgbGVhZGluZ1RvTmV4dCA9IHN0YXRpb25JZCArIDEgPT09IG5leHRJZDtcblxuICAgICAgLy8gQ29uZHVpdCBiYXNlIHJhaWxcbiAgICAgIGcubGluZVN0eWxlKDEyLCAweDA4MTYyOCwgMC45NCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeDEsIHdpcmVZKTtcbiAgICAgIGcubGluZVRvKHgyLCB3aXJlWSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gR2xvd2luZyBuZW9uIHdpcmVcbiAgICAgIGNvbnN0IGNvbG9yID0gZW5lcmdpemVkID8gMHgzNGQzOTkgOiBsZWFkaW5nVG9OZXh0ID8gMHgyMmQzZWUgOiAweDMzNDE1NTtcbiAgICAgIGNvbnN0IGFscGhhID0gZW5lcmdpemVkID8gMC45NSA6IGxlYWRpbmdUb05leHQgPyAwLjU1IDogMC40O1xuICAgICAgZy5saW5lU3R5bGUoNCwgY29sb3IsIGFscGhhKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyh4MSwgd2lyZVkpO1xuICAgICAgZy5saW5lVG8oeDIsIHdpcmVZKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBFbmVyZ2l6ZWQgY2lyY3VpdHM6IDMgc3RhZ2dlcmVkIGVuZXJneSBwdWxzZXMgd2l0aCBnbG93aW5nIHRyYWlscyAmIGVsZWN0cmljIG1pY3JvLXNwYXJrc1xuICAgICAgaWYgKGVuZXJnaXplZCkge1xuICAgICAgICBmb3IgKGxldCBrID0gMDsgayA8IDM7IGsrKykge1xuICAgICAgICAgIGNvbnN0IHB1bHNlVCA9ICh0aGlzLmFuaW1DbG9jayAqIDAuNzIgKyBpICogMC4xOSArIGsgKiAwLjMzMykgJSAxO1xuICAgICAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguTGluZWFyKHgxLCB4MiwgcHVsc2VUKTtcbiAgICAgICAgICBjb25zdCB0YWlsWCA9IFBoYXNlci5NYXRoLkxpbmVhcih4MSwgeDIsIE1hdGgubWF4KDAsIHB1bHNlVCAtIDAuMDYpKTtcbiAgICAgICAgICBnLmxpbmVTdHlsZSg1LCAweDY3ZThmOSwgMC41NSk7XG4gICAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgICBnLm1vdmVUbyh0YWlsWCwgd2lyZVkpO1xuICAgICAgICAgIGcubGluZVRvKHB4LCB3aXJlWSk7XG4gICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC45NSk7XG4gICAgICAgICAgZy5maWxsQ2lyY2xlKHB4LCB3aXJlWSwgNS41KTtcbiAgICAgICAgICBnLmZpbGxTdHlsZSgweDM0ZDM5OSwgMC40KTtcbiAgICAgICAgICBnLmZpbGxDaXJjbGUocHgsIHdpcmVZLCAxNCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdWJ0bGUgY3JhY2tsaW5nIGFyYyBvZmZzZXQgYWxvbmcgZW5lcmdpemVkIHdpcmVcbiAgICAgICAgY29uc3QgYXJjVCA9ICh0aGlzLmFuaW1DbG9jayAqIDEuOSArIGkgKiAwLjQxKSAlIDE7XG4gICAgICAgIGNvbnN0IGF4ID0gUGhhc2VyLk1hdGguTGluZWFyKHgxICsgMzAsIHgyIC0gMzAsIGFyY1QpO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDQyICsgaSkgKiA2O1xuICAgICAgICBnLmxpbmVTdHlsZSgyLCAweGE3ZjNkMCwgMC43NSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKGF4IC0gMTIsIHdpcmVZKTtcbiAgICAgICAgZy5saW5lVG8oYXgsIHdpcmVZICsgaml0dGVyKTtcbiAgICAgICAgZy5saW5lVG8oYXggKyAxMiwgd2lyZVkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH0gZWxzZSBpZiAobGVhZGluZ1RvTmV4dCkge1xuICAgICAgICAvLyBBbmltYXRlZCBkaXJlY3Rpb25hbCBjaGV2cm9ucyBndWlkaW5nIHBsYXllcnMgdG93YXJkIG5leHQgYWN0aXZlIHN0YXRpb25cbiAgICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCA0OyBjKyspIHtcbiAgICAgICAgICBjb25zdCBjdCA9ICh0aGlzLmFuaW1DbG9jayAqIDAuNSArIGMgKiAwLjI1KSAlIDE7XG4gICAgICAgICAgY29uc3QgY3ggPSBQaGFzZXIuTWF0aC5MaW5lYXIoeDEgKyAzMCwgeDIgLSAzMCwgY3QpO1xuICAgICAgICAgIGNvbnN0IGNhID0gTWF0aC5zaW4oY3QgKiBNYXRoLlBJKSAqIDAuODU7XG4gICAgICAgICAgZy5saW5lU3R5bGUoMywgMHgyMmQzZWUsIGNhKTtcbiAgICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGcubW92ZVRvKGN4IC0gNywgd2lyZVkgLSA3KTtcbiAgICAgICAgICBnLmxpbmVUbyhjeCArIDMsIHdpcmVZKTtcbiAgICAgICAgICBnLmxpbmVUbyhjeCAtIDcsIHdpcmVZICsgNyk7XG4gICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQdWxzZSBNYXN0ZXIgUG93ZXIgQ29yZSBnbG93ICYgaGFsb1xuICAgIGNvbnN0IGFsbE9ubGluZSA9IHRoaXMuc29sdmVkU3RhdGlvbnMubGVuZ3RoID49IFNUQVRJT05TLmxlbmd0aDtcbiAgICBjb25zdCBwdWxzZSA9IDAuMTYgKyBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDQpICogMC4wNztcbiAgICB0aGlzLmNvcmVHbG93LnNldEZpbGxTdHlsZShhbGxPbmxpbmUgPyAweDM0ZDM5OSA6IDB4MjJkM2VlLCBhbGxPbmxpbmUgPyAwLjM0ICsgcHVsc2UgOiBwdWxzZSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdUZXJtaW5hbFNjcmVlbnMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMudGVybWluYWxGeEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IG5leHRJZCA9IHRoaXMuc29sdmVkU3RhdGlvbnMubGVuZ3RoICsgMTtcblxuICAgIHRoaXMuc3RhdGlvblZpc3VhbHMuZm9yRWFjaCgoc3YpID0+IHtcbiAgICAgIGNvbnN0IHNvbHZlZCA9IHRoaXMuc29sdmVkU3RhdGlvbnMuaW5jbHVkZXMoc3YuaWQpO1xuICAgICAgY29uc3QgaXNOZXh0ID0gc3YuaWQgPT09IG5leHRJZDtcblxuICAgICAgLy8gTW9uaXRvciBzY3JlZW4gcmVjdGFuZ2xlIGFsaWduZWQgd2l0aCB0aGUgdGVybWluYWwgc3ByaXRlJ3MgZGlzcGxheSBiZXplbFxuICAgICAgY29uc3Qgc3ggPSBzdi54IC0gMzY7XG4gICAgICBjb25zdCBzeSA9IEZMT09SX1kgLSAxNTA7XG4gICAgICBjb25zdCBzdyA9IDcyO1xuICAgICAgY29uc3Qgc2ggPSA0NjtcblxuICAgICAgaWYgKHNvbHZlZCB8fCBpc05leHQpIHtcbiAgICAgICAgY29uc3Qgd2F2ZUNvbG9yID0gc29sdmVkID8gMHg2ZWU3YjcgOiAweDY3ZThmOTtcbiAgICAgICAgY29uc3QgYmFyQ29sb3IgPSBzb2x2ZWQgPyAweDM0ZDM5OSA6IDB4MjJkM2VlO1xuXG4gICAgICAgIC8vIFNjcm9sbGluZyBvc2NpbGxvc2NvcGUgc2luZSB3YXZlIGFjcm9zcyB0aGUgdGVybWluYWwgbW9uaXRvclxuICAgICAgICBnLmxpbmVTdHlsZSgyLjIsIHdhdmVDb2xvciwgMC45KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSAxNjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHQgPSBpIC8gc3RlcHM7XG4gICAgICAgICAgY29uc3Qgd3ggPSBzeCArIDQgKyB0ICogKHN3IC0gOCk7XG4gICAgICAgICAgY29uc3QgZnJlcSA9IHNvbHZlZCA/IDcuNSA6IDUuNTtcbiAgICAgICAgICBjb25zdCBhbXAgPSBzb2x2ZWQgPyA5IDogMTE7XG4gICAgICAgICAgY29uc3Qgd3kgPSBzeSArIHNoICogMC41ICsgTWF0aC5zaW4odCAqIGZyZXEgKyB0aGlzLmFuaW1DbG9jayAqIChzb2x2ZWQgPyA2IDogNC41KSArIHN2LmlkKSAqIGFtcDtcbiAgICAgICAgICBpZiAoaSA9PT0gMCkgZy5tb3ZlVG8od3gsIHd5KTtcbiAgICAgICAgICBlbHNlIGcubGluZVRvKHd4LCB3eSk7XG4gICAgICAgIH1cbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgLy8gTW92aW5nIGhvcml6b250YWwgc2NhbmxpbmUgc3dlZXBcbiAgICAgICAgY29uc3Qgc2NhblkgPSBzeSArIDIgKyAoKHRoaXMuYW5pbUNsb2NrICogMjYgKyBzdi5pZCAqIDExKSAlIChzaCAtIDQpKTtcbiAgICAgICAgZy5saW5lU3R5bGUoMiwgMHhmZmZmZmYsIDAuMjUpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhzeCArIDIsIHNjYW5ZKTtcbiAgICAgICAgZy5saW5lVG8oc3ggKyBzdyAtIDIsIHNjYW5ZKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgLy8gQmxpbmtpbmcgY3Vyc29yIC8gdGVsZW1ldHJ5IGJhcnMgYXQgYm90dG9tIG9mIHNjcmVlblxuICAgICAgICBpZiAoTWF0aC5mbG9vcih0aGlzLmFuaW1DbG9jayAqIDIuNSArIHN2LmlkKSAlIDIgPT09IDApIHtcbiAgICAgICAgICBnLmZpbGxTdHlsZShiYXJDb2xvciwgMC45KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHN4ICsgc3cgLSAxMiwgc3kgKyBzaCAtIDEwLCA3LCA1KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFB1bHNpbmcgZmxvb3IgdGFyZ2V0IHJpbmcgdW5kZXIgdGhlIG5leHQgYWN0aXZlIHN0YXRpb25cbiAgICAgICAgaWYgKGlzTmV4dCkge1xuICAgICAgICAgIGNvbnN0IHJpbmdSID0gNTQgKyBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDQuNSkgKiAxMDtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgzLCAweDIyZDNlZSwgMC41NSArIE1hdGguc2luKHRoaXMuYW5pbUNsb2NrICogNC41KSAqIDAuMjUpO1xuICAgICAgICAgIGcuc3Ryb2tlRWxsaXBzZShzdi54LCBGTE9PUl9ZICsgMiwgcmluZ1IgKiAyLCAyNCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIExvY2tlZCB0ZXJtaW5hbDogc3VidGxlIHNsb3cgYW1iZXIgc3RhbmRieSBzY2FuICsgYmxpbmtpbmcgaW5kaWNhdG9yIGRvdFxuICAgICAgICBjb25zdCBzY2FuWSA9IHN5ICsgNCArICgodGhpcy5hbmltQ2xvY2sgKiAxMiArIHN2LmlkICogNykgJSAoc2ggLSA4KSk7XG4gICAgICAgIGcubGluZVN0eWxlKDEuNSwgMHhmNTllMGIsIDAuMyk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHN4ICsgNCwgc2NhblkpO1xuICAgICAgICBnLmxpbmVUbyhzeCArIHN3IC0gNCwgc2NhblkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICBpZiAoTWF0aC5mbG9vcih0aGlzLmFuaW1DbG9jayAqIDEuNiArIHN2LmlkKSAlIDIgPT09IDApIHtcbiAgICAgICAgICBnLmZpbGxTdHlsZSgweGZiNzE4NSwgMC44NSk7XG4gICAgICAgICAgZy5maWxsQ2lyY2xlKHN4ICsgc3cgLSAxMCwgc3kgKyA5LCAzLjUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdQYXJ0aWNsZXNBbmRDb3JlRngoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZnhHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICAvLyBBbmltYXRlZCByb3RhdGluZyBhcmNzIGFyb3VuZCB0aGUgTWFzdGVyIFBvd2VyIENvcmVcbiAgICBjb25zdCBjb3JlWCA9IDMxNjA7XG4gICAgY29uc3QgY29yZVkgPSBGTE9PUl9ZIC0gMTQwO1xuICAgIGNvbnN0IGFsbE9ubGluZSA9IHRoaXMuc29sdmVkU3RhdGlvbnMubGVuZ3RoID49IFNUQVRJT05TLmxlbmd0aDtcbiAgICBjb25zdCBhcmNDb2xvciA9IGFsbE9ubGluZSA/IDB4MzRkMzk5IDogMHgyMmQzZWU7XG4gICAgY29uc3Qgcm90MSA9IHRoaXMuYW5pbUNsb2NrICogKGFsbE9ubGluZSA/IDIuNCA6IDEuMSk7XG4gICAgY29uc3Qgcm90MiA9IC10aGlzLmFuaW1DbG9jayAqIChhbGxPbmxpbmUgPyAxLjggOiAwLjgpO1xuXG4gICAgZy5saW5lU3R5bGUoMy41LCBhcmNDb2xvciwgYWxsT25saW5lID8gMC44NSA6IDAuNDUpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5hcmMoY29yZVgsIGNvcmVZLCA5Niwgcm90MSwgcm90MSArIDEuNCk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLmFyYyhjb3JlWCwgY29yZVksIDk2LCByb3QxICsgTWF0aC5QSSwgcm90MSArIE1hdGguUEkgKyAxLjQpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgZy5saW5lU3R5bGUoMi41LCAweDY3ZThmOSwgYWxsT25saW5lID8gMC43NSA6IDAuMyk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLmFyYyhjb3JlWCwgY29yZVksIDEyMiwgcm90Miwgcm90MiArIDEuMSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBEcmF3IGFsbCBhY3RpdmUgZW5lcmd5IHBhcnRpY2xlc1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhcnRpY2xlcykge1xuICAgICAgY29uc3QgYWxwaGEgPSBQaGFzZXIuTWF0aC5DbGFtcChwLmxpZmUgLyBwLm1heExpZmUsIDAsIDEpO1xuICAgICAgaWYgKHAua2luZCA9PT0gJ3JpbmcnKSB7XG4gICAgICAgIGcubGluZVN0eWxlKDQgKiBhbHBoYSwgcC5jb2xvciwgYWxwaGEgKiAwLjkpO1xuICAgICAgICBnLnN0cm9rZUNpcmNsZShwLngsIHAueSwgcC5yYWRpdXMpO1xuICAgICAgfSBlbHNlIGlmIChwLmtpbmQgPT09ICdtb3RlJykge1xuICAgICAgICBnLmZpbGxTdHlsZShwLmNvbG9yLCBhbHBoYSAqIDAuNDUpO1xuICAgICAgICBnLmZpbGxDaXJjbGUocC54LCBwLnksIHAucmFkaXVzICogMi4xKTtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIGFscGhhICogMC43KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKHAueCwgcC55LCBwLnJhZGl1cyAqIDAuOCk7XG4gICAgICB9IGVsc2UgaWYgKHAua2luZCA9PT0gJ2NvbmZldHRpJykge1xuICAgICAgICBjb25zdCB3ID0gcC5yYWRpdXMgKiAxLjY7XG4gICAgICAgIGNvbnN0IGggPSBwLnJhZGl1cyAqICgwLjQ1ICsgTWF0aC5hYnMoTWF0aC5jb3MocC5yb3QgPz8gMCkpICogMC42NSk7XG4gICAgICAgIGcuZmlsbFN0eWxlKHAuY29sb3IsIGFscGhhKTtcbiAgICAgICAgZy5maWxsUmVjdChwLnggLSB3ICogMC41LCBwLnkgLSBoICogMC41LCB3LCBoKTtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIGFscGhhICogMC40NSk7XG4gICAgICAgIGcuZmlsbFJlY3QocC54IC0gdyAqIDAuMzUsIHAueSAtIGggKiAwLjM1LCB3ICogMC40LCBoICogMC40KTtcbiAgICAgIH0gZWxzZSBpZiAocC5raW5kID09PSAnZHVzdCcpIHtcbiAgICAgICAgZy5maWxsU3R5bGUocC5jb2xvciwgYWxwaGEgKiAwLjU1KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKHAueCwgcC55LCBwLnJhZGl1cyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnLmZpbGxTdHlsZShwLmNvbG9yLCBhbHBoYSk7XG4gICAgICAgIGcuZmlsbENpcmNsZShwLngsIHAueSwgcC5yYWRpdXMpO1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgYWxwaGEgKiAwLjc1KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKHAueCwgcC55LCBwLnJhZGl1cyAqIDAuNDUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0ZsdWN0dWF0aW9uTGlnaHRpbmcoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZmx1Y3R1YXRpb25PdmVybGF5O1xuICAgIGcuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gUHJlLXdhcm5pbmcgcmVkL2FtYmVyIHN0cm9iZSBwdWxzZSBzbyBwbGF5ZXJzIHNlZSBhIHBvd2VyIGRpcCBjb21pbmdcbiAgICBpZiAodGhpcy5mbHVjdHVhdGlvbldhcm5pbmcpIHtcbiAgICAgIGNvbnN0IHdhcm5QdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbUNsb2NrICogOSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGVmNDQ0NCwgMC4wNCArIHdhcm5QdWxzZSAqIDAuMDcpO1xuICAgICAgZy5maWxsUmVjdCgwLCAwLCBXT1JMRF9XSURUSCwgQkFTRV9IRUlHSFQgKyA4MCk7XG5cbiAgICAgIGZvciAobGV0IGx4ID0gMjYwOyBseCA8IFdPUkxEX1dJRFRIOyBseCArPSA1MjApIHtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhlZjQ0NDQsIDAuMjIgKiB3YXJuUHVsc2UpO1xuICAgICAgICBnLmZpbGxDaXJjbGUobHgsIDg2LCA1Mik7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZmNhNWE1LCAwLjcgKiB3YXJuUHVsc2UpO1xuICAgICAgICBnLmZpbGxDaXJjbGUobHgsIDg2LCAxMik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmZsdWN0dWF0aW9uQWN0aXZlKSByZXR1cm47XG5cbiAgICAvLyBTbW9vdGggZmFkZS1pbiBhbmQgZmFkZS1vdXQgcmFtcCAoMC4zNXMgaW4sIDAuNDVzIG91dCkgd2l0aCBkcmFtYXRpYyByZWQtYWxlcnQgZmxhc2hpbmdcbiAgICBjb25zdCBlbGFwc2VkID0gRkxVQ1RVQVRJT05fRFVSQVRJT05fU0VDIC0gdGhpcy5mbHVjdHVhdGlvblJlbWFpbmluZztcbiAgICBjb25zdCBmYWRlSW4gPSBQaGFzZXIuTWF0aC5DbGFtcChlbGFwc2VkIC8gMC4zNSwgMCwgMSk7XG4gICAgY29uc3QgZmFkZU91dCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuZmx1Y3R1YXRpb25SZW1haW5pbmcgLyAwLjQ1LCAwLCAxKTtcbiAgICBjb25zdCBlbnZlbG9wZSA9IE1hdGgubWluKGZhZGVJbiwgZmFkZU91dCk7XG5cbiAgICAvLyBEYXJrZW5lZCBibGFja291dCBiYWNrZHJvcCArIGZsYXNoaW5nIGNyaW1zb24gZW1lcmdlbmN5IHB1bHNlXG4gICAgY29uc3QgZ2VudGxlRmxpY2tlciA9ICgwLjI4ICsgTWF0aC5zaW4odGhpcy5hbmltQ2xvY2sgKiAxMCkgKiAwLjA0KSAqIGVudmVsb3BlO1xuICAgIGcuZmlsbFN0eWxlKDB4MDQwYjE4LCBnZW50bGVGbGlja2VyKTtcbiAgICBnLmZpbGxSZWN0KDAsIDAsIFdPUkxEX1dJRFRILCBCQVNFX0hFSUdIVCArIDgwKTtcblxuICAgIGNvbnN0IHJlZFN0cm9iZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbUNsb2NrICogMTQpO1xuICAgIGcuZmlsbFN0eWxlKDB4ZGMyNjI2LCAoMC4wNyArIHJlZFN0cm9iZSAqIDAuMTQpICogZW52ZWxvcGUpO1xuICAgIGcuZmlsbFJlY3QoMCwgMCwgV09STERfV0lEVEgsIEJBU0VfSEVJR0hUICsgODApO1xuXG4gICAgLy8gT3ZlcmhlYWQgZmxhc2hpbmcgcmVkIGVtZXJnZW5jeSBzdHJvYmUgYmVhY29ucyAmIGRvd253YXJkIGxpZ2h0IGNvbmVzIGFjcm9zcyB0aGUgbGFiXG4gICAgZm9yIChsZXQgbHggPSAyNjA7IGx4IDwgV09STERfV0lEVEg7IGx4ICs9IDUyMCkge1xuICAgICAgY29uc3QgcGhhc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDE0ICsgKGx4IC8gNTIwKSAqIDAuOCk7XG4gICAgICBjb25zdCBjb25lQWxwaGEgPSAoMC4wOCArIHBoYXNlICogMC4xOCkgKiBlbnZlbG9wZTtcblxuICAgICAgLy8gRG93bndhcmQgY3JpbXNvbiBlbWVyZ2VuY3kgY29uZVxuICAgICAgZy5maWxsU3R5bGUoMHhlZjQ0NDQsIGNvbmVBbHBoYSk7XG4gICAgICBnLmZpbGxUcmlhbmdsZShseCAtIDE4LCA4OCwgbHggKyAxOCwgODgsIGx4ICsgMTUwLCBGTE9PUl9ZKTtcbiAgICAgIGcuZmlsbFRyaWFuZ2xlKGx4IC0gMTgsIDg4LCBseCArIDE1MCwgRkxPT1JfWSwgbHggLSAxNTAsIEZMT09SX1kpO1xuXG4gICAgICAvLyBHbG93aW5nIHJlZCBzdHJvYmUgaGFsbyArIGJyaWdodCBidWxiIGNvcmVcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZWY0NDQ0LCAoMC4yMiArIHBoYXNlICogMC4zMikgKiBlbnZlbG9wZSk7XG4gICAgICBnLmZpbGxDaXJjbGUobHgsIDg0LCA3Mik7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmNGQ2ZCwgKDAuNTUgKyBwaGFzZSAqIDAuNDUpICogZW52ZWxvcGUpO1xuICAgICAgZy5maWxsQ2lyY2xlKGx4LCA4NCwgMTgpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsICgwLjUgKyBwaGFzZSAqIDAuNSkgKiBlbnZlbG9wZSk7XG4gICAgICBnLmZpbGxDaXJjbGUobHgsIDg0LCA3KTtcbiAgICB9XG5cbiAgICAvLyBXaWRlLCBnZW5lcm91cyBlbWVyZ2VuY3kgbGlnaHQgcG9vbHMgYXJvdW5kIGJvdGggcmVzZWFyY2hlcnMgc28gY29vcmRpbmF0aW9uIHN0YXlzIGNvbWZvcnRhYmxlXG4gICAgZy5maWxsU3R5bGUoMHgzOGJkZjgsIDAuMTQgKiBlbnZlbG9wZSk7XG4gICAgZy5maWxsQ2lyY2xlKHRoaXMucDEueCwgdGhpcy5wMS55IC0gOTUsIDIyMCk7XG4gICAgZy5maWxsU3R5bGUoMHg2N2U4ZjksIDAuMTIgKiBlbnZlbG9wZSk7XG4gICAgZy5maWxsQ2lyY2xlKHRoaXMucDEueCwgdGhpcy5wMS55IC0gOTUsIDEzMCk7XG5cbiAgICBnLmZpbGxTdHlsZSgweGZiYmYyNCwgMC4xNCAqIGVudmVsb3BlKTtcbiAgICBnLmZpbGxDaXJjbGUodGhpcy5wMi54LCB0aGlzLnAyLnkgLSA5NSwgMjIwKTtcbiAgICBnLmZpbGxTdHlsZSgweGZkZTY4YSwgMC4xMiAqIGVudmVsb3BlKTtcbiAgICBnLmZpbGxDaXJjbGUodGhpcy5wMi54LCB0aGlzLnAyLnkgLSA5NSwgMTMwKTtcblxuICAgIC8vIEtlZXAgdGhlIG5leHQgYWN0aXZlIHN0YXRpb24gaWxsdW1pbmF0ZWQgd2l0aCBhbiBlbWVyZ2VuY3kgYmVhY29uIGdsb3dcbiAgICBjb25zdCBuZXh0Q2ZnID0gU1RBVElPTlMuZmluZCgocykgPT4gIXRoaXMuc29sdmVkU3RhdGlvbnMuaW5jbHVkZXMocy5pZCkpO1xuICAgIGlmIChuZXh0Q2ZnKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweDM0ZDM5OSwgMC4xNSAqIGVudmVsb3BlKTtcbiAgICAgIGcuZmlsbENpcmNsZShuZXh0Q2ZnLndvcmxkWCwgRkxPT1JfWSAtIDEyMCwgMTg1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVN0YXRpb25Qcm9tcHRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHAxTmVhciA9IHRoaXMuZmluZE5lYXJlc3RTdGF0aW9uKHRoaXMucDEueCk7XG4gICAgY29uc3QgcDJOZWFyID0gdGhpcy5maW5kTmVhcmVzdFN0YXRpb24odGhpcy5wMi54KTtcbiAgICBjb25zdCBuZXh0SWQgPSB0aGlzLnNvbHZlZFN0YXRpb25zLmxlbmd0aCArIDE7XG4gICAgY29uc3QgYm9iT2Zmc2V0ID0gTWF0aC5zaW4odGhpcy5hbmltQ2xvY2sgKiA1KSAqIDQ7XG5cbiAgICB0aGlzLnN0YXRpb25WaXN1YWxzLmZvckVhY2goKHN2KSA9PiB7XG4gICAgICBjb25zdCBzaG93ID1cbiAgICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgICB0aGlzLmFjdGl2ZVN0YXRpb25JZCA9PT0gbnVsbCAmJlxuICAgICAgICAocDFOZWFyID09PSBzdi5pZCB8fCBwMk5lYXIgPT09IHN2LmlkKTtcbiAgICAgIHN2LnByb21wdEJnLnNldFZpc2libGUoc2hvdyk7XG4gICAgICBzdi5wcm9tcHRUZXh0LnNldFZpc2libGUoc2hvdyk7XG5cbiAgICAgIGlmIChzaG93KSB7XG4gICAgICAgIGNvbnN0IHNvbHZlZCA9IHRoaXMuc29sdmVkU3RhdGlvbnMuaW5jbHVkZXMoc3YuaWQpO1xuICAgICAgICBjb25zdCBsb2NrZWQgPSBzdi5pZCA+IG5leHRJZDtcbiAgICAgICAgbGV0IHRleHQ6IHN0cmluZztcbiAgICAgICAgbGV0IHN0cm9rZUNvbG9yOiBudW1iZXI7XG5cbiAgICAgICAgaWYgKHNvbHZlZCkge1xuICAgICAgICAgIHRleHQgPSB0aGlzLmlzQ29hcnNlUG9pbnRlciA/ICdcdTI3MTMgT05MSU5FIFx1MjAxNCBUQVAgVE8gVklFVycgOiAnXHUyNzEzIE9OTElORSBcdTIwMTQgW0VdL1tFTlRFUl0gVklFVyc7XG4gICAgICAgICAgc3Ryb2tlQ29sb3IgPSAweDM0ZDM5OTtcbiAgICAgICAgfSBlbHNlIGlmIChsb2NrZWQpIHtcbiAgICAgICAgICB0ZXh0ID0gYFx1RDgzRFx1REQxMiBTT0xWRSBTVEFUSU9OICR7c3YuaWQgLSAxfSBGSVJTVGA7XG4gICAgICAgICAgc3Ryb2tlQ29sb3IgPSAweGY1OWUwYjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0ZXh0ID0gdGhpcy5pc0NvYXJzZVBvaW50ZXJcbiAgICAgICAgICAgID8gJ1x1MjVCNiBUQVAgVE8gT1BFTiBURVJNSU5BTCdcbiAgICAgICAgICAgIDogJ1x1MjVCNiBQUkVTUyBbRV0gb3IgW0VOVEVSXSBPUEVOJztcbiAgICAgICAgICBzdHJva2VDb2xvciA9IDB4MjJkM2VlO1xuICAgICAgICB9XG5cbiAgICAgICAgc3YucHJvbXB0VGV4dC5zZXRUZXh0KHRleHQpO1xuICAgICAgICBjb25zdCB0YXJnZXRXID0gTWF0aC5tYXgoMjkwLCBzdi5wcm9tcHRUZXh0LndpZHRoICsgMjgpO1xuICAgICAgICBzdi5wcm9tcHRCZy5zZXRTaXplKHRhcmdldFcsIDQwKTtcbiAgICAgICAgc3YucHJvbXB0Qmcuc2V0U3Ryb2tlU3R5bGUoMi41LCBzdHJva2VDb2xvciwgMC45NSk7XG4gICAgICAgIHN2LnByb21wdEJnLnNldFBvc2l0aW9uKHN2LngsIEZMT09SX1kgLSAyMjggKyBib2JPZmZzZXQpO1xuICAgICAgICBzdi5wcm9tcHRUZXh0LnNldFBvc2l0aW9uKHN2LngsIEZMT09SX1kgLSAyMjggKyBib2JPZmZzZXQpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEaXJlY3Rpb25hbEd1aWRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBuZXh0Q2ZnID0gU1RBVElPTlMuZmluZCgocykgPT4gIXRoaXMuc29sdmVkU3RhdGlvbnMuaW5jbHVkZXMocy5pZCkpO1xuICAgIGNvbnN0IHNob3dHdWlkZSA9IHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5hY3RpdmVTdGF0aW9uSWQgPT09IG51bGwgJiYgISFuZXh0Q2ZnO1xuXG4gICAgdGhpcy5iZWFjb25Db250YWluZXIuc2V0VmlzaWJsZShzaG93R3VpZGUpO1xuICAgIHRoaXMuYmVhY29uQmVhbS5zZXRWaXNpYmxlKHNob3dHdWlkZSk7XG5cbiAgICBpZiAoIXNob3dHdWlkZSB8fCAhbmV4dENmZykge1xuICAgICAgdGhpcy5lZGdlUG9pbnRlckNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBCb3VuY2UgYmVhY29uIGRpcmVjdGx5IGFib3ZlIG5leHQgYWN0aXZlIHN0YXRpb25cbiAgICBjb25zdCBib3VuY2UgPSBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDUuMikgKiA5O1xuICAgIHRoaXMuYmVhY29uQ29udGFpbmVyLnNldFBvc2l0aW9uKG5leHRDZmcud29ybGRYLCBGTE9PUl9ZIC0gMzQ4ICsgYm91bmNlKTtcbiAgICB0aGlzLmJlYWNvblRleHQuc2V0VGV4dChgXHUyNUJDIE5FWFQ6IFNULTAke25leHRDZmcuaWR9YCk7XG4gICAgdGhpcy5iZWFjb25CZWFtLnNldFBvc2l0aW9uKG5leHRDZmcud29ybGRYLCBGTE9PUl9ZIC0gMTkwKTtcbiAgICB0aGlzLmJlYWNvbkJlYW0uc2V0QWxwaGEoMC4wNiArIE1hdGguc2luKHRoaXMuYW5pbUNsb2NrICogNCkgKiAwLjAzKTtcblxuICAgIC8vIENoZWNrIGlmIG5leHQgYWN0aXZlIHN0YXRpb24gaXMgb3V0c2lkZSB0aGUgdmlzaWJsZSBjYW1lcmEgdmlld1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNvbnN0IHZpZXdMZWZ0ID0gY2FtLnNjcm9sbFg7XG4gICAgY29uc3Qgdmlld1JpZ2h0ID0gY2FtLnNjcm9sbFggKyBjYW0ud2lkdGggLyBjYW0uem9vbTtcbiAgICBjb25zdCBtYXJnaW4gPSA5MDtcblxuICAgIGlmIChuZXh0Q2ZnLndvcmxkWCA+IHZpZXdSaWdodCAtIG1hcmdpbikge1xuICAgICAgdGhpcy5lZGdlUG9pbnRlckNvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5lZGdlUG9pbnRlclRleHQuc2V0VGV4dChgTkVYVDogU1QtMCR7bmV4dENmZy5pZH0gXHUyMTkyYCk7XG4gICAgICBjb25zdCBwdWxzZVggPSBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDYpICogNjtcbiAgICAgIHRoaXMuZWRnZVBvaW50ZXJDb250YWluZXIuc2V0UG9zaXRpb24odGhpcy5zY2FsZS53aWR0aCAtIDEzNSArIHB1bHNlWCwgdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjUyKTtcbiAgICB9IGVsc2UgaWYgKG5leHRDZmcud29ybGRYIDwgdmlld0xlZnQgKyBtYXJnaW4pIHtcbiAgICAgIHRoaXMuZWRnZVBvaW50ZXJDb250YWluZXIuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMuZWRnZVBvaW50ZXJUZXh0LnNldFRleHQoYFx1MjE5MCBORVhUOiBTVC0wJHtuZXh0Q2ZnLmlkfWApO1xuICAgICAgY29uc3QgcHVsc2VYID0gTWF0aC5zaW4odGhpcy5hbmltQ2xvY2sgKiA2KSAqIDY7XG4gICAgICB0aGlzLmVkZ2VQb2ludGVyQ29udGFpbmVyLnNldFBvc2l0aW9uKDEzNSArIHB1bHNlWCwgdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjUyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lZGdlUG9pbnRlckNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhdGVTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zb2x2ZWRTdGF0aW9ucy5sZW5ndGggKiAyMDAsXG4gICAgICBsaXZlczogMSxcbiAgICAgIHRpbWVSZW1haW5pbmdTZWM6IE1hdGgucm91bmQodGhpcy50aW1lUmVtYWluaW5nU2VjICogMTApIC8gMTAsXG4gICAgICBzb2x2ZWRTdGF0aW9uczogWy4uLnRoaXMuc29sdmVkU3RhdGlvbnNdLFxuICAgICAgdW5sb2NrZWRDb2RlczogU1RBVElPTlMuZmlsdGVyKChzKSA9PiB0aGlzLnNvbHZlZFN0YXRpb25zLmluY2x1ZGVzKHMuaWQpKS5tYXAoKHMpID0+IHMuY29kZUNoYXIpLFxuICAgICAgYWN0aXZlU3RhdGlvbklkOiB0aGlzLmFjdGl2ZVN0YXRpb25JZCxcbiAgICAgIGZsdWN0dWF0aW9uQWN0aXZlOiB0aGlzLmZsdWN0dWF0aW9uQWN0aXZlLFxuICAgICAgZmx1Y3R1YXRpb25XYXJuaW5nOiB0aGlzLmZsdWN0dWF0aW9uV2FybmluZyxcbiAgICAgIGZsdWN0dWF0aW9uV2FybmluZ1NlYzogTWF0aC5yb3VuZCh0aGlzLmZsdWN0dWF0aW9uV2FybmluZ1NlYyAqIDEwKSAvIDEwLFxuICAgICAgbG9ja291dFJlbWFpbmluZ1NlYzogTWF0aC5yb3VuZCh0aGlzLnVpLmdldExvY2tvdXRSZW1haW5pbmcoKSAqIDEwKSAvIDEwLFxuICAgICAgdG90YWxBdHRlbXB0czogdGhpcy50b3RhbEF0dGVtcHRzLFxuICAgICAgY29ycmVjdEF0dGVtcHRzOiB0aGlzLmNvcnJlY3RBdHRlbXB0cyxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHRoaXMucDE/LnggPz8gMjQwKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnAxPy55ID8/IEZMT09SX1kpLFxuICAgICAgICBmYWNpbmc6IHRoaXMucDFGYWNpbmcsXG4gICAgICAgIG5lYXJTdGF0aW9uSWQ6IHRoaXMucDEgPyB0aGlzLmZpbmROZWFyZXN0U3RhdGlvbih0aGlzLnAxLngpIDogbnVsbCxcbiAgICAgIH0sXG4gICAgICBwbGF5ZXIyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wMj8ueCA/PyAzMzApLFxuICAgICAgICB5OiBNYXRoLnJvdW5kKHRoaXMucDI/LnkgPz8gRkxPT1JfWSksXG4gICAgICAgIGZhY2luZzogdGhpcy5wMkZhY2luZyxcbiAgICAgICAgbmVhclN0YXRpb25JZDogdGhpcy5wMiA/IHRoaXMuZmluZE5lYXJlc3RTdGF0aW9uKHRoaXMucDIueCkgOiBudWxsLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlckdhbWVIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc2NlbmUgPSB0aGlzO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgZ2V0IHN0YXRlKCkge1xuICAgICAgICByZXR1cm4gc2NlbmUuZ2V0U3RhdGVTbmFwc2hvdCgpO1xuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBjb25zdCBzdGVwRHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHNjZW5lLnN0ZXBTaW11bGF0aW9uKHN0ZXBEdCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgc2NlbmUucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIHNjZW5lLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgICAgc2NlbmUuc3RhcnRNaXNzaW9uKCk7XG4gICAgICB9LFxuICAgICAgb3BlblN0YXRpb24oc3RhdGlvbklkOiBudW1iZXIpIHtcbiAgICAgICAgc2NlbmUub3BlblN0YXRpb24oc3RhdGlvbklkKTtcbiAgICAgIH0sXG4gICAgICBzb2x2ZVN0YXRpb25Gb3JUZXN0KHN0YXRpb25JZDogbnVtYmVyKSB7XG4gICAgICAgIHNjZW5lLm9uU3RhdGlvblNvbHZlZChzdGF0aW9uSWQpO1xuICAgICAgfSxcbiAgICAgIHRyaWdnZXJGbHVjdHVhdGlvbigpIHtcbiAgICAgICAgc2NlbmUudHJpZ2dlckZsdWN0dWF0aW9uKCk7XG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJjb25zdCBtZW1vcnlTdG9yZSA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KCk7XG5cbmV4cG9ydCBjb25zdCBwbGF0Zm9ybSA9IHtcbiAgYXN5bmMgbG9hZEJlc3RUaW1lKCk6IFByb21pc2U8bnVtYmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgICBpZiAoc3RvcmFnZT8uZ2V0SXRlbSkge1xuICAgICAgICBjb25zdCB2YWwgPSBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICAgIFByb21pc2UucmVzb2x2ZShzdG9yYWdlLmdldEl0ZW0oJ2ZwZ19iZXN0X3RpbWUnKSksXG4gICAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNDAwKSksXG4gICAgICAgIF0pO1xuICAgICAgICByZXR1cm4gdmFsID8gTnVtYmVyKHZhbCkgOiBudWxsO1xuICAgICAgfVxuICAgICAgY29uc3QgbG9jYWwgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2ZwZ19iZXN0X3RpbWUnKTtcbiAgICAgIHJldHVybiBsb2NhbCA/IE51bWJlcihsb2NhbCkgOiBudWxsO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29uc3QgbWVtID0gbWVtb3J5U3RvcmUuZ2V0KCdmcGdfYmVzdF90aW1lJyk7XG4gICAgICByZXR1cm4gbWVtID8gTnVtYmVyKG1lbSkgOiBudWxsO1xuICAgIH1cbiAgfSxcblxuICBhc3luYyBzYXZlQmVzdFRpbWUocmVtYWluaW5nU2VjOiBudW1iZXIpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCB2YWwgPSBTdHJpbmcoTWF0aC5mbG9vcihyZW1haW5pbmdTZWMpKTtcbiAgICBtZW1vcnlTdG9yZS5zZXQoJ2ZwZ19iZXN0X3RpbWUnLCB2YWwpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgICBpZiAoc3RvcmFnZT8uc2V0SXRlbSkge1xuICAgICAgICBhd2FpdCBQcm9taXNlLnJlc29sdmUoc3RvcmFnZS5zZXRJdGVtKCdmcGdfYmVzdF90aW1lJywgdmFsKSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnZnBnX2Jlc3RfdGltZScsIHZhbCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTYWZlIG5vLW9wIGluIHNhbmRib3hlZCBpZnJhbWVzXG4gICAgfVxuICB9LFxuXG4gIGhpZGVUb3VjaEdhbWVwYWQoKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5oaWRlPy4oKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBpZiBob3N0IGdhbWVwYWQgaXMgYWJzZW50XG4gICAgfVxuICB9LFxufTtcbiIsICJpbXBvcnQgeyBTdGF0aW9uQ29uZmlnIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTVEFUSU9OUzogU3RhdGlvbkNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6IDEsXG4gICAgY29kZUNoYXI6ICdLJyxcbiAgICByZXF1aXJlZENvZGU6IG51bGwsXG4gICAgd29ybGRYOiA0ODAsXG4gICAgc2hvcnROYW1lOiAnS0UgdnMuIFBFJyxcbiAgICBmdWxsVGl0bGU6ICdTdGF0aW9uIDEgXHUyMDE0IEtpbmV0aWMgJiBQb3RlbnRpYWwgRW5lcmd5JyxcbiAgICBzb2xUYWc6ICdTVEFUSU9OIDAxIFx1MjAyMiBWQSBTT0wgUFMuNUEnLFxuICAgIHN1YnRpdGxlOiAnSWRlbnRpZnkgd2hldGhlciBlYWNoIGxhYiBzeXN0ZW0gcHJpbWFyaWx5IHN0b3JlcyBQb3RlbnRpYWwgRW5lcmd5IChQRSkgb3IgZXhoaWJpdHMgS2luZXRpYyBFbmVyZ3kgKEtFKS4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgY29kZUNoYXI6ICc4JyxcbiAgICByZXF1aXJlZENvZGU6ICdLJyxcbiAgICB3b3JsZFg6IDEwNDAsXG4gICAgc2hvcnROYW1lOiAnS0UgQ2FsY3VsYXRpb24nLFxuICAgIGZ1bGxUaXRsZTogJ1N0YXRpb24gMiBcdTIwMTQgS2luZXRpYyBFbmVyZ3kgQ2FsY3VsYXRpb24nLFxuICAgIHNvbFRhZzogJ1NUQVRJT04gMDIgXHUyMDIyIFZBIFNPTCBQUy41QScsXG4gICAgc3VidGl0bGU6ICdVc2UgdGhlIGtpbmV0aWMgZW5lcmd5IGZvcm11bGEgS0UgPSBcdTAwQkQgXHUwMEQ3IG0gXHUwMEQ3IHZcdTAwQjIgdG8gY29tcHV0ZSBleGFjdCBlbmVyZ3kgb3V0cHV0IGluIEpvdWxlcyAoSikgYW5kIGFuYWx5emUgc3BlZWQgZWZmZWN0cy4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgY29kZUNoYXI6ICdUJyxcbiAgICByZXF1aXJlZENvZGU6ICc4JyxcbiAgICB3b3JsZFg6IDE2MDAsXG4gICAgc2hvcnROYW1lOiAnVHJhbnNmb3JtYXRpb25zJyxcbiAgICBmdWxsVGl0bGU6ICdTdGF0aW9uIDMgXHUyMDE0IEVuZXJneSBUcmFuc2Zvcm1hdGlvbnMnLFxuICAgIHNvbFRhZzogJ1NUQVRJT04gMDMgXHUyMDIyIFZBIFNPTCBQUy41QicsXG4gICAgc3VidGl0bGU6ICdNYXRjaCBlYWNoIGxhYiBkZXZpY2UgdG8gdGhlIGNvcnJlY3QgZW5lcmd5IHRyYW5zZm9ybWF0aW9uIHBhdGh3YXkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiA0LFxuICAgIGNvZGVDaGFyOiAnQycsXG4gICAgcmVxdWlyZWRDb2RlOiAnVCcsXG4gICAgd29ybGRYOiAyMTYwLFxuICAgIHNob3J0TmFtZTogJ0NvbnNlcnZhdGlvbicsXG4gICAgZnVsbFRpdGxlOiAnU3RhdGlvbiA0IFx1MjAxNCBMYXcgb2YgQ29uc2VydmF0aW9uIG9mIEVuZXJneScsXG4gICAgc29sVGFnOiAnU1RBVElPTiAwNCBcdTIwMjIgVkEgU09MIFBTLjVCJyxcbiAgICBzdWJ0aXRsZTogJ0FwcGx5IGNvbnNlcnZhdGlvbiBvZiBlbmVyZ3kgaW4gbWVjaGFuaWNhbCBzeXN0ZW1zIHdoZXJlIFRvdGFsIEVuZXJneSA9IFBFICsgS0UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiA1LFxuICAgIGNvZGVDaGFyOiAnOScsXG4gICAgcmVxdWlyZWRDb2RlOiAnQycsXG4gICAgd29ybGRYOiAyNzIwLFxuICAgIHNob3J0TmFtZTogJ0VuZXJneSBUcmFuc2ZlcicsXG4gICAgZnVsbFRpdGxlOiAnU3RhdGlvbiA1IFx1MjAxNCBGYWNpbGl0eSBQb3dlciBUcmFuc2ZlciBDaGFpbicsXG4gICAgc29sVGFnOiAnU1RBVElPTiAwNSBcdTIwMjIgVkEgU09MIFBTLjVDJyxcbiAgICBzdWJ0aXRsZTogJ1RyYWNlIHRoZSBmYWNpbGl0eSBwb3dlciB0cmFuc2ZlciBjaGFpbiBhbmQgaWRlbnRpZnkgaG93IHRoZXJtYWwgYW5kIHJhZGlhbnQgZW5lcmd5IHRyYW5zZmVyIHRocm91Z2ggbWF0dGVyIGFuZCBzcGFjZSEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDYsXG4gICAgY29kZUNoYXI6ICdYJyxcbiAgICByZXF1aXJlZENvZGU6ICc5JyxcbiAgICB3b3JsZFg6IDMyODAsXG4gICAgc2hvcnROYW1lOiAnVGhlcm1hbCBNaW5pLVF1aXonLFxuICAgIGZ1bGxUaXRsZTogJ1N0YXRpb24gNiBcdTIwMTQgVHJhbnNmb3JtYXRpb25zICYgVGhlcm1hbCBUcmFuc2ZlciBNaW5pLVF1aXonLFxuICAgIHNvbFRhZzogJ1NUQVRJT04gMDYgXHUyMDIyIFZBIFNPTCBQUy41Qlx1MjAxM0MnLFxuICAgIHN1YnRpdGxlOiAnTWFzdGVyIGNvbmR1Y3Rpb24sIGNvbnZlY3Rpb24sIHJhZGlhdGlvbiwgYW5kIGVuZXJneSB0cmFuc2Zvcm1hdGlvbnMgaW4gdGhpcyBmaW5hbCBtaW5pLXF1aXogdG8gaWduaXRlIHRoZSBNYXN0ZXIgUG93ZXIgQ29yZSEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBWb2NhYlRlcm0ge1xuICB0ZXJtOiBzdHJpbmc7XG4gIHRhZzogc3RyaW5nO1xuICBkZWZpbml0aW9uOiBzdHJpbmc7XG4gIGV4YW1wbGU6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFZPQ0FCX1RFUk1TOiBWb2NhYlRlcm1bXSA9IFtcbiAge1xuICAgIHRlcm06ICdLaW5ldGljIEVuZXJneSAoS0UpJyxcbiAgICB0YWc6ICdQUy41QScsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBlbmVyZ3kgb2YgbW90aW9uLiBBbnkgbW92aW5nIG9iamVjdCBoYXMga2luZXRpYyBlbmVyZ3ksIHdoaWNoIGRlcGVuZHMgb24gaXRzIG1hc3MgYW5kIHZlbG9jaXR5IChLRSA9IFx1MDBCRCBcdTAwRDcgbSBcdTAwRDcgdlx1MDBCMikuJyxcbiAgICBleGFtcGxlOiAnQSByb2xsaW5nIGxhYiBjYXJ0LCBzcGlubmluZyB3aW5kIHR1cmJpbmUsIG9yIGZsb3dpbmcgcml2ZXIuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdQb3RlbnRpYWwgRW5lcmd5IChQRSknLFxuICAgIHRhZzogJ1BTLjVBJyxcbiAgICBkZWZpbml0aW9uOiAnU3RvcmVkIGVuZXJneSBiYXNlZCBvbiBhbiBvYmplY3RcdTIwMTlzIHBvc2l0aW9uIChoZWlnaHQgYWJvdmUgdGhlIGdyb3VuZCkgb3IgY29uZGl0aW9uIChzdHJldGNoZWQgb3IgY29tcHJlc3NlZCBzaGFwZSkuJyxcbiAgICBleGFtcGxlOiAnQSBjb2FzdGVyIGNhciBwYXVzZWQgYXQgdGhlIHRvcCBvZiBhIGhpbGwgb3IgYSBjb21wcmVzc2VkIHN0ZWVsIHNwcmluZy4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0xhdyBvZiBDb25zZXJ2YXRpb24gb2YgRW5lcmd5JyxcbiAgICB0YWc6ICdQUy41QicsXG4gICAgZGVmaW5pdGlvbjogJ0VuZXJneSBjYW5ub3QgYmUgY3JlYXRlZCBvciBkZXN0cm95ZWQ7IGl0IGNhbiBvbmx5IHRyYW5zZm9ybSBmcm9tIG9uZSBmb3JtIHRvIGFub3RoZXIgb3IgdHJhbnNmZXIgYmV0d2VlbiBvYmplY3RzLiBUb3RhbCBlbmVyZ3kgc3RheXMgY29uc3RhbnQuJyxcbiAgICBleGFtcGxlOiAnT24gYSBmcmljdGlvbmxlc3MgdHJhY2ssIGFzIFBFIGRlY3JlYXNlcyBnb2luZyBkb3duaGlsbCwgS0UgaW5jcmVhc2VzIGJ5IHRoZSBleGFjdCBzYW1lIGFtb3VudC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0VuZXJneSBUcmFuc2Zvcm1hdGlvbicsXG4gICAgdGFnOiAnUFMuNUInLFxuICAgIGRlZmluaXRpb246ICdUaGUgcHJvY2VzcyBvZiBlbmVyZ3kgY2hhbmdpbmcgZnJvbSBvbmUgZm9ybSBpbnRvIG9uZSBvciBtb3JlIGRpZmZlcmVudCBmb3Jtcy4nLFxuICAgIGV4YW1wbGU6ICdBIHNvbGFyIHBhbmVsIHRyYW5zZm9ybXMgcmFkaWFudCAobGlnaHQpIGVuZXJneSBpbnRvIGVsZWN0cmljYWwgZW5lcmd5LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnRW5lcmd5IFRyYW5zZmVyJyxcbiAgICB0YWc6ICdQUy41QycsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSBtb3ZlbWVudCBvZiBlbmVyZ3kgZnJvbSBvbmUgb2JqZWN0LCBwbGFjZSwgb3Igc3lzdGVtIHRvIGFub3RoZXJcdTIwMTRzdWNoIGFzIHRoZXJtYWwgZW5lcmd5IG1vdmluZyB2aWEgY29uZHVjdGlvbiwgY29udmVjdGlvbiwgb3IgcmFkaWF0aW9uLicsXG4gICAgZXhhbXBsZTogJ0hlYXQgbW92aW5nIGZyb20gYSBob3QgYm9pbGVyIHBpcGUgZGlyZWN0bHkgaW50byBhIG1ldGFsIHR1cmJpbmUgY2FzaW5nIGJ5IGNvbmR1Y3Rpb24uJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdNZWNoYW5pY2FsIEVuZXJneScsXG4gICAgdGFnOiAnUFMuNUFcdTIwMTNCJyxcbiAgICBkZWZpbml0aW9uOiAnVGhlIGNvbWJpbmVkIHRvdGFsIG9mIGtpbmV0aWMgZW5lcmd5IGFuZCBwb3RlbnRpYWwgZW5lcmd5IGluIGEgbW92aW5nIG9yIHBvc2l0aW9uZWQgc3lzdGVtIChNZWNoYW5pY2FsIEVuZXJneSA9IEtFICsgUEUpLicsXG4gICAgZXhhbXBsZTogJ0Egc3dpbmdpbmcgcGVuZHVsdW0gb3IgYSBzcGlubmluZyBzdGVhbSB0dXJiaW5lLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnVGhlcm1hbCBFbmVyZ3knLFxuICAgIHRhZzogJ1BTLjVCXHUyMDEzQycsXG4gICAgZGVmaW5pdGlvbjogJ1RoZSB0b3RhbCBraW5ldGljIGVuZXJneSBvZiB0aGUgY29uc3RhbnRseSBtb3ZpbmcgYXRvbXMgYW5kIG1vbGVjdWxlcyBpbnNpZGUgYSBzdWJzdGFuY2U7IG9mdGVuIGZlbHQgYXMgaGVhdC4nLFxuICAgIGV4YW1wbGU6ICdXYXJtdGggcHJvZHVjZWQgYnkgYW4gZWxlY3RyaWMgdG9hc3RlciBjb2lsIG9yIGZyaWN0aW9uIG9uIGEgdHJhY2suJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdDaGVtaWNhbCBFbmVyZ3knLFxuICAgIHRhZzogJ1BTLjVCJyxcbiAgICBkZWZpbml0aW9uOiAnUG90ZW50aWFsIGVuZXJneSBzdG9yZWQgaW5zaWRlIHRoZSBjaGVtaWNhbCBib25kcyBvZiBtYXR0ZXIsIHJlbGVhc2VkIHdoZW4gYSBjaGVtaWNhbCByZWFjdGlvbiBvY2N1cnMuJyxcbiAgICBleGFtcGxlOiAnRW5lcmd5IHN0b3JlZCBpbnNpZGUgYmF0dGVyaWVzLCBmdWVsIGZvciBhIGdlbmVyYXRvciwgb3IgZm9vZC4nLFxuICB9LFxuICB7XG4gICAgdGVybTogJ0pvdWxlIChKKScsXG4gICAgdGFnOiAnUFMuNUEnLFxuICAgIGRlZmluaXRpb246ICdUaGUgc3RhbmRhcmQgU0kgbWV0cmljIHVuaXQgdXNlZCB0byBtZWFzdXJlIGFsbCBmb3JtcyBvZiBlbmVyZ3kgYW5kIHdvcmsuJyxcbiAgICBleGFtcGxlOiAnQSA0IGtnIGNhcnQgbW92aW5nIGF0IDMgbS9zIGhhcyAxOCBKb3VsZXMgKDE4IEopIG9mIGtpbmV0aWMgZW5lcmd5LicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU1RBVElPTl8xX1NDRU5BUklPUyA9IFtcbiAge1xuICAgIGlkOiAnY29hc3RlcicsXG4gICAgbGFiZWw6ICdSb2xsZXIgQ29hc3RlciBhdCBQZWFrJyxcbiAgICBkZXNjOiAnQSB0ZXN0IGNhciBpcyBwYXVzZWQgYXQgdGhlIGhpZ2hlc3QgcGVhayBvZiB0aGUgZ3Jhdml0eSB0cmFjaywgMTIgbWV0ZXJzIGFib3ZlIHRoZSBncm91bmQuJyxcbiAgICBhbnN3ZXI6ICdQRScgYXMgY29uc3QsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhcnQnLFxuICAgIGxhYmVsOiAnUm9sbGluZyBMYWIgQ2FydCcsXG4gICAgZGVzYzogJ0EgNCBrZyBzZW5zb3IgY2FydCBpcyBnbGlkaW5nIHJhcGlkbHkgYWxvbmcgdGhlIGZyaWN0aW9ubGVzcyBhaXIgdHJhY2sgYXQgNSBtL3MuJyxcbiAgICBhbnN3ZXI6ICdLRScgYXMgY29uc3QsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NwcmluZycsXG4gICAgbGFiZWw6ICdDb21wcmVzc2VkIENvaWwgU3ByaW5nJyxcbiAgICBkZXNjOiAnQSBoZWF2eSBzdGVlbCBzcHJpbmcgaXMgdGlnaHRseSBjb21wcmVzc2VkIGFuZCBoZWxkIHN0YXRpb25hcnkgaW5zaWRlIGEgbGF1bmNoIGNsYW1wLicsXG4gICAgYW5zd2VyOiAnUEUnIGFzIGNvbnN0LFxuICB9LFxuICB7XG4gICAgaWQ6ICdiYW5kJyxcbiAgICBsYWJlbDogJ1N0cmV0Y2hlZCBMYXVuY2ggQmFuZCcsXG4gICAgZGVzYzogJ0EgdGhpY2sgZWxhc3RpYyBiYW5kIGlzIHB1bGxlZCBiYWNrIHRpZ2h0bHkgYWNyb3NzIGEgbGF1bmNoZXIgYW5kIGhlbGQgc3RpbGwgYmVmb3JlIHJlbGVhc2UuJyxcbiAgICBhbnN3ZXI6ICdQRScgYXMgY29uc3QsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3R1cmJpbmUnLFxuICAgIGxhYmVsOiAnU3Bpbm5pbmcgV2luZCBGYW4nLFxuICAgIGRlc2M6ICdBIGxhYm9yYXRvcnkgdHVyYmluZSBibGFkZSBpcyBzcGlubmluZyByYXBpZGx5IGF0IDEyMCByb3RhdGlvbnMgcGVyIG1pbnV0ZSBpbnNpZGUgdGhlIHdpbmQgdHVubmVsLicsXG4gICAgYW5zd2VyOiAnS0UnIGFzIGNvbnN0LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNUQVRJT05fMl9QUk9CTEVNUyA9IFtcbiAge1xuICAgIGlkOiAnY2FsYzEnLFxuICAgIHByb21wdDogJ0EgbGFiIGNhcnQgaGFzIGEgbWFzcyAobSkgb2YgNCBrZyBhbmQgbW92ZXMgYXQgYSB2ZWxvY2l0eSAodikgb2YgMyBtL3MuIFdoYXQgaXMgaXRzIEtpbmV0aWMgRW5lcmd5PycsXG4gICAgZ2l2ZW46ICdtID0gNCBrZyAgfCAgdiA9IDMgbS9zJyxcbiAgICBvcHRpb25zOiBbJzEyIEonLCAnMTggSicsICcyNCBKJywgJzM2IEonXSxcbiAgICBhbnN3ZXI6ICcxOCBKJyxcbiAgICBleHBsYW5hdGlvbjogJ0NhbGMgMTogS0UgPSBcdTAwQkQgXHUwMEQ3IDQga2cgXHUwMEQ3ICgzIG0vcylcdTAwQjIgPSAyIFx1MDBENyA5ID0gMTggSi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYWxjMicsXG4gICAgcHJvbXB0OiAnQSAyIGtnIGZseXdoZWVsIHRlc3QgcHVjayBnbGlkZXMgYXQgYSB2ZWxvY2l0eSAodikgb2YgNSBtL3MuIFdoYXQgaXMgaXRzIEtpbmV0aWMgRW5lcmd5PycsXG4gICAgZ2l2ZW46ICdtID0gMiBrZyAgfCAgdiA9IDUgbS9zJyxcbiAgICBvcHRpb25zOiBbJzEwIEonLCAnMjAgSicsICcyNSBKJywgJzUwIEonXSxcbiAgICBhbnN3ZXI6ICcyNSBKJyxcbiAgICBleHBsYW5hdGlvbjogJ0NhbGMgMjogS0UgPSBcdTAwQkQgXHUwMEQ3IDIga2cgXHUwMEQ3ICg1IG0vcylcdTAwQjIgPSAxIFx1MDBENyAyNSA9IDI1IEouJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FsYzMnLFxuICAgIHByb21wdDogJ0EgNiBrZyBkaWFnbm9zdGljIHJvdmVyIHJvbGxzIGRvd24gdGhlIGxhYiBjb3JyaWRvciBhdCBhIHZlbG9jaXR5ICh2KSBvZiAyIG0vcy4gV2hhdCBpcyBpdHMgS2luZXRpYyBFbmVyZ3k/JyxcbiAgICBnaXZlbjogJ20gPSA2IGtnICB8ICB2ID0gMiBtL3MnLFxuICAgIG9wdGlvbnM6IFsnNiBKJywgJzEyIEonLCAnMjQgSicsICczNiBKJ10sXG4gICAgYW5zd2VyOiAnMTIgSicsXG4gICAgZXhwbGFuYXRpb246ICdDYWxjIDM6IEtFID0gXHUwMEJEIFx1MDBENyA2IGtnIFx1MDBENyAoMiBtL3MpXHUwMEIyID0gMyBcdTAwRDcgNCA9IDEyIEouJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FsYzQnLFxuICAgIHByb21wdDogJ0EgNCBrZyBzZW5zb3IgZHJvbmUgZG91YmxlcyBpdHMgc3BlZWQgZnJvbSAyIG0vcyB0byA0IG0vcy4gV2hhdCBoYXBwZW5zIHRvIGl0cyBLaW5ldGljIEVuZXJneT8nLFxuICAgIGdpdmVuOiAnbSA9IDQga2cgIHwgIHY6IDIgbS9zIFx1MjE5MiA0IG0vcyAoMlx1MDBENyBzcGVlZCknLFxuICAgIG9wdGlvbnM6IFsnU3RheXMgdGhlIHNhbWUnLCAnRG91YmxlcyAoMlx1MDBENyknLCAnVHJpcGxlcyAoM1x1MDBENyknLCAnUXVhZHJ1cGxlcyAoNFx1MDBENyknXSxcbiAgICBhbnN3ZXI6ICdRdWFkcnVwbGVzICg0XHUwMEQ3KScsXG4gICAgZXhwbGFuYXRpb246ICdDYWxjIDQ6IEJlY2F1c2UgdmVsb2NpdHkgaXMgc3F1YXJlZCAodlx1MDBCMiksIGRvdWJsaW5nIHNwZWVkIG11bHRpcGxpZXMgS0UgYnkgMlx1MDBCMiA9IDRcdTAwRDcgKGZyb20gOCBKIHRvIDMyIEopIScsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU1RBVElPTl8zX0RFVklDRVMgPSBbXG4gIHtcbiAgICBpZDogJ3NvbGFyJyxcbiAgICBkZXZpY2U6ICdQaG90b3ZvbHRhaWMgU29sYXIgUGFuZWwnLFxuICAgIG9wdGlvbnM6IFsnUmFkaWFudCBcdTIxOTIgRWxlY3RyaWNhbCcsICdUaGVybWFsIFx1MjE5MiBNZWNoYW5pY2FsJywgJ0NoZW1pY2FsIFx1MjE5MiBOdWNsZWFyJ10sXG4gICAgYW5zd2VyOiAnUmFkaWFudCBcdTIxOTIgRWxlY3RyaWNhbCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RvYXN0ZXInLFxuICAgIGRldmljZTogJ0VsZWN0cmljIEhlYXRpbmcgQ29pbCAoVG9hc3RlciknLFxuICAgIG9wdGlvbnM6IFsnTWVjaGFuaWNhbCBcdTIxOTIgU291bmQnLCAnRWxlY3RyaWNhbCBcdTIxOTIgVGhlcm1hbCcsICdSYWRpYW50IFx1MjE5MiBDaGVtaWNhbCddLFxuICAgIGFuc3dlcjogJ0VsZWN0cmljYWwgXHUyMTkyIFRoZXJtYWwnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmbGFzaGxpZ2h0JyxcbiAgICBkZXZpY2U6ICdCYXR0ZXJ5LVBvd2VyZWQgRmxhc2hsaWdodCcsXG4gICAgb3B0aW9uczogWydDaGVtaWNhbCBcdTIxOTIgRWxlY3RyaWNhbCBcdTIxOTIgUmFkaWFudCcsICdFbGVjdHJpY2FsIFx1MjE5MiBNZWNoYW5pY2FsIFx1MjE5MiBTb3VuZCcsICdUaGVybWFsIFx1MjE5MiBDaGVtaWNhbCBcdTIxOTIgUmFkaWFudCddLFxuICAgIGFuc3dlcjogJ0NoZW1pY2FsIFx1MjE5MiBFbGVjdHJpY2FsIFx1MjE5MiBSYWRpYW50JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZmFuJyxcbiAgICBkZXZpY2U6ICdFbGVjdHJpYyBWZW50aWxhdGlvbiBGYW4nLFxuICAgIG9wdGlvbnM6IFsnRWxlY3RyaWNhbCBcdTIxOTIgTWVjaGFuaWNhbCcsICdDaGVtaWNhbCBcdTIxOTIgUmFkaWFudCcsICdUaGVybWFsIFx1MjE5MiBOdWNsZWFyJ10sXG4gICAgYW5zd2VyOiAnRWxlY3RyaWNhbCBcdTIxOTIgTWVjaGFuaWNhbCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dlbmVyYXRvcicsXG4gICAgZGV2aWNlOiAnRnVlbC1Qb3dlcmVkIEJhY2t1cCBHZW5lcmF0b3InLFxuICAgIG9wdGlvbnM6IFsnUmFkaWFudCBcdTIxOTIgTWVjaGFuaWNhbCBcdTIxOTIgVGhlcm1hbCcsICdDaGVtaWNhbCBcdTIxOTIgTWVjaGFuaWNhbCBcdTIxOTIgRWxlY3RyaWNhbCcsICdFbGVjdHJpY2FsIFx1MjE5MiBDaGVtaWNhbCBcdTIxOTIgU291bmQnXSxcbiAgICBhbnN3ZXI6ICdDaGVtaWNhbCBcdTIxOTIgTWVjaGFuaWNhbCBcdTIxOTIgRWxlY3RyaWNhbCcsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU1RBVElPTl80X0RBVEEgPSB7XG4gIHByaW5jaXBsZVF1ZXN0aW9uOlxuICAgICdJbiBhIGNsb3NlZCBzeXN0ZW0gd2l0aCBubyBmcmljdGlvbiwgd2hhdCBoYXBwZW5zIHRvIHRvdGFsIG1lY2hhbmljYWwgZW5lcmd5IGFzIGEgcGVuZHVsdW0gc3dpbmdzIGRvd253YXJkPycsXG4gIHByaW5jaXBsZU9wdGlvbnM6IFtcbiAgICAnVG90YWwgZW5lcmd5IGRlY3JlYXNlcyBhcyBoZWlnaHQgZHJvcHMuJyxcbiAgICAnRW5lcmd5IGlzIG5laXRoZXIgY3JlYXRlZCBub3IgZGVzdHJveWVkOyBQRSBjb252ZXJ0cyB0byBLRSB3aGlsZSB0b3RhbCBlbmVyZ3kgc3RheXMgY29uc3RhbnQuJyxcbiAgICAnTmV3IGtpbmV0aWMgZW5lcmd5IGlzIGNyZWF0ZWQgb3V0IG9mIG5vdGhpbmcgYXQgdGhlIGJvdHRvbS4nLFxuICBdLFxuICBwcmluY2lwbGVBbnN3ZXI6XG4gICAgJ0VuZXJneSBpcyBuZWl0aGVyIGNyZWF0ZWQgbm9yIGRlc3Ryb3llZDsgUEUgY29udmVydHMgdG8gS0Ugd2hpbGUgdG90YWwgZW5lcmd5IHN0YXlzIGNvbnN0YW50LicsXG4gIGNhbGNRdWVzdGlvbjpcbiAgICAnQSBjbG9zZWQtc3lzdGVtIHRlc3QgY2FydCBoYXMgVG90YWwgTWVjaGFuaWNhbCBFbmVyZ3kgPSAxMDAgSi4gQXQgbWlkLXNsb3BlLCBpdHMgUG90ZW50aWFsIEVuZXJneSAoUEUpIGlzIDM1IEouIFdoYXQgaXMgaXRzIEtpbmV0aWMgRW5lcmd5IChLRSk/JyxcbiAgY2FsY09wdGlvbnM6IFsnMzUgSicsICc1MCBKJywgJzY1IEonLCAnMTM1IEonXSxcbiAgY2FsY0Fuc3dlcjogJzY1IEonLFxuICBjYWxjMlF1ZXN0aW9uOlxuICAgICdIaWdoZXIgdXAgb24gdGhlIHNhbWUgMTAwIEogZnJpY3Rpb25sZXNzIHRyYWNrLCB0aGUgY2FydFx1MjAxOXMgS2luZXRpYyBFbmVyZ3kgKEtFKSBpcyAyMCBKLiBXaGF0IGlzIGl0cyBQb3RlbnRpYWwgRW5lcmd5IChQRSkgdGhlcmU/JyxcbiAgY2FsYzJPcHRpb25zOiBbJzIwIEonLCAnNjAgSicsICc4MCBKJywgJzEyMCBKJ10sXG4gIGNhbGMyQW5zd2VyOiAnODAgSicsXG4gIGZyaWN0aW9uUXVlc3Rpb246XG4gICAgJ1doZW4gZnJpY3Rpb24gc2xvd3MgZG93biBhIHJlYWwgcm9sbGluZyBjYXJ0IG9uIGEgbGFiIHRyYWNrLCB3aHkgaXMgZW5lcmd5IFNUSUxMIGNvbnNlcnZlZD8nLFxuICBmcmljdGlvbk9wdGlvbnM6IFtcbiAgICAnVGhlIGtpbmV0aWMgZW5lcmd5IGRpc2FwcGVhcnMgY29tcGxldGVseSBmcm9tIHRoZSB1bml2ZXJzZS4nLFxuICAgICdNZWNoYW5pY2FsIGVuZXJneSB0cmFuc2Zvcm1zIGludG8gdGhlcm1hbCAoaGVhdCkgYW5kIHNvdW5kIGVuZXJneSwgc28gdG90YWwgZW5lcmd5IHN0YXlzIHRoZSBzYW1lLicsXG4gICAgJ0ZyaWN0aW9uIGRlc3Ryb3lzIHBvdGVudGlhbCBlbmVyZ3kgdG8gY29vbCBkb3duIHRoZSB0cmFjay4nLFxuICBdLFxuICBmcmljdGlvbkFuc3dlcjpcbiAgICAnTWVjaGFuaWNhbCBlbmVyZ3kgdHJhbnNmb3JtcyBpbnRvIHRoZXJtYWwgKGhlYXQpIGFuZCBzb3VuZCBlbmVyZ3ksIHNvIHRvdGFsIGVuZXJneSBzdGF5cyB0aGUgc2FtZS4nLFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBUcmFuc2Zlck5vZGUge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICByb2xlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBTVEFUSU9OXzVfTk9ERVM6IFRyYW5zZmVyTm9kZVtdID0gW1xuICB7IGlkOiAndHVyYmluZScsIHRpdGxlOiAnMS4gU3RlYW0gVHVyYmluZScsIHJvbGU6ICdQcmVzc3VyaXplZCBzdGVhbSBzcGlucyBibGFkZXMgKE1lY2hhbmljYWwpJyB9LFxuICB7IGlkOiAnZ2VuZXJhdG9yJywgdGl0bGU6ICcyLiBHZW5lcmF0b3InLCByb2xlOiAnU3Bpbm5pbmcgbWFnbmV0cyBpbmR1Y2UgY3VycmVudCAoRWxlY3RyaWNhbCknIH0sXG4gIHsgaWQ6ICd0cmFuc2Zvcm1lcicsIHRpdGxlOiAnMy4gVHJhbnNmb3JtZXInLCByb2xlOiAnQWRqdXN0cyB2b2x0YWdlIGZvciBzYWZlIHRyYW5zbWlzc2lvbicgfSxcbiAgeyBpZDogJ2dyaWQnLCB0aXRsZTogJzQuIEZhY2lsaXR5IEdyaWQnLCByb2xlOiAnRGVsaXZlcnMgZWxlY3RyaWNhbCBlbmVyZ3kgdG8gbGFiIHRlcm1pbmFscycgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTVEFUSU9OXzVfRElTUExBWV9PUkRFUiA9IFsndHJhbnNmb3JtZXInLCAndHVyYmluZScsICdncmlkJywgJ2dlbmVyYXRvciddO1xuZXhwb3J0IGNvbnN0IFNUQVRJT05fNV9DT1JSRUNUX09SREVSID0gWyd0dXJiaW5lJywgJ2dlbmVyYXRvcicsICd0cmFuc2Zvcm1lcicsICdncmlkJ107XG5cbmV4cG9ydCBjb25zdCBTVEFUSU9OXzVfVFJBTlNGRVJfUVVFU1RJT05TID0gW1xuICB7XG4gICAgaWQ6ICdjb25kdWN0aW9uJyxcbiAgICBwcm9tcHQ6ICdIb3cgZG9lcyB0aGVybWFsIGVuZXJneSB0cmFuc2ZlciBmcm9tIGhvdCBzdGVhbSBwaXBlcyBkaXJlY3RseSBpbnRvIHRoZSB0b3VjaGluZyBtZXRhbCB0dXJiaW5lIGhvdXNpbmc/JyxcbiAgICBvcHRpb25zOiBbJ0NvbmR1Y3Rpb24gKGRpcmVjdCBjb250YWN0KScsICdSYWRpYXRpb24gKGxpZ2h0IHdhdmVzKScsICdOdWNsZWFyIGZpc3Npb24nXSxcbiAgICBhbnN3ZXI6ICdDb25kdWN0aW9uIChkaXJlY3QgY29udGFjdCknLFxuICAgIGV4cGxhbmF0aW9uOiAnQ29uZHVjdGlvbiB0cmFuc2ZlcnMgdGhlcm1hbCBlbmVyZ3kgdGhyb3VnaCBkaXJlY3QgcGFydGljbGUtdG8tcGFydGljbGUgY29udGFjdCBiZXR3ZWVuIHRvdWNoaW5nIG9iamVjdHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncmFkaWF0aW9uJyxcbiAgICBwcm9tcHQ6ICdTdW5saWdodCB0cmF2ZWxzIGFjcm9zcyBlbXB0eSBzcGFjZSB0byBjaGFyZ2UgdGhlIGxhYlx1MjAxOXMgcm9vZnRvcCBzb2xhciBhcnJheXMuIFdoaWNoIHR5cGUgb2YgZW5lcmd5IHRyYW5zZmVyIG1vdmVzIGVuZXJneSB3aXRob3V0IG5lZWRpbmcgbWF0dGVyPycsXG4gICAgb3B0aW9uczogWydDb25kdWN0aW9uJywgJ0NvbnZlY3Rpb24nLCAnUmFkaWF0aW9uJ10sXG4gICAgYW5zd2VyOiAnUmFkaWF0aW9uJyxcbiAgICBleHBsYW5hdGlvbjogJ1JhZGlhdGlvbiB0cmFuc2ZlcnMgZW5lcmd5IGFzIGVsZWN0cm9tYWduZXRpYyB3YXZlcyBhbmQgY2FuIHRyYXZlbCB0aHJvdWdoIHRoZSB2YWN1dW0gb2YgZW1wdHkgc3BhY2UuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTVEFUSU9OXzZfTUlOSV9RVUlaID0gW1xuICB7XG4gICAgaWQ6ICdxX2NvbmR1Y3Rpb24nLFxuICAgIHByb21wdDogJ0EgcmVzZWFyY2hlciB0b3VjaGVzIGEgd2FybSBjb3BwZXIgaGVhdCBzaW5rIGFuZCB0aGVybWFsIGVuZXJneSBtb3ZlcyBkaXJlY3RseSBmcm9tIHRoZSBtZXRhbCBpbnRvIHRoZWlyIGdsb3ZlLiBXaGljaCB0aGVybWFsIHRyYW5zZmVyIGlzIHRoaXM/JyxcbiAgICBvcHRpb25zOiBbJ0NvbmR1Y3Rpb24nLCAnQ29udmVjdGlvbicsICdSYWRpYXRpb24nXSxcbiAgICBhbnN3ZXI6ICdDb25kdWN0aW9uJyxcbiAgICBleHBsYW5hdGlvbjogJ1ExOiBDb25kdWN0aW9uIHRyYW5zZmVycyB0aGVybWFsIGVuZXJneSB0aHJvdWdoIGRpcmVjdCBwYXJ0aWNsZS10by1wYXJ0aWNsZSBjb250YWN0LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3FfY29udmVjdGlvbicsXG4gICAgcHJvbXB0OiAnV2FybSBhaXIgcmlzZXMgZnJvbSBhIGxhYiBoZWF0aW5nIHZlbnQgd2hpbGUgY29vbGVyIGFpciBzaW5rcyB0byByZXBsYWNlIGl0LCBjcmVhdGluZyBhIGNpcmN1bGF0aW5nIGxvb3AuIFdoaWNoIHRoZXJtYWwgdHJhbnNmZXIgaXMgdGhpcz8nLFxuICAgIG9wdGlvbnM6IFsnQ29uZHVjdGlvbicsICdDb252ZWN0aW9uJywgJ1JhZGlhdGlvbiddLFxuICAgIGFuc3dlcjogJ0NvbnZlY3Rpb24nLFxuICAgIGV4cGxhbmF0aW9uOiAnUTI6IENvbnZlY3Rpb24gdHJhbnNmZXJzIHRoZXJtYWwgZW5lcmd5IHRocm91Z2ggdGhlIGNpcmN1bGFyIG1vdmVtZW50IG9mIHdhcm0gYW5kIGNvb2wgZmx1aWRzIChsaXF1aWRzIG9yIGdhc2VzKS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdxX3JhZGlhdGlvbicsXG4gICAgcHJvbXB0OiAnQW4gaW5mcmFyZWQgaGVhdCBsYW1wIHdhcm1zIGEgc2FtcGxlIGJlYWtlciBhY3Jvc3MgdGhlIGxhYiBiZW5jaCB3aXRob3V0IHRvdWNoaW5nIGl0IG9yIGJsb3dpbmcgYWlyLiBXaGljaCB0aGVybWFsIHRyYW5zZmVyIGlzIHRoaXM/JyxcbiAgICBvcHRpb25zOiBbJ0NvbmR1Y3Rpb24nLCAnQ29udmVjdGlvbicsICdSYWRpYXRpb24nXSxcbiAgICBhbnN3ZXI6ICdSYWRpYXRpb24nLFxuICAgIGV4cGxhbmF0aW9uOiAnUTM6IFJhZGlhdGlvbiB0cmFuc2ZlcnMgdGhlcm1hbCBlbmVyZ3kgdmlhIGVsZWN0cm9tYWduZXRpYyB3YXZlcyB3aXRob3V0IG5lZWRpbmcgZGlyZWN0IGNvbnRhY3Qgb3IgYSBmbHVpZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdxX3RyYW5zZm9ybScsXG4gICAgcHJvbXB0OiAnRmFsbGluZyB3YXRlciBzcGlucyBhIGh5ZHJvZWxlY3RyaWMgdHVyYmluZSBjb25uZWN0ZWQgdG8gYSBnZW5lcmF0b3IsIHNsaWdodGx5IHdhcm1pbmcgdGhlIG1ldGFsIGJlYXJpbmdzLiBXaGljaCBlbmVyZ3kgdHJhbnNmb3JtYXRpb24gb2NjdXJzPycsXG4gICAgb3B0aW9uczogW1xuICAgICAgJ1RoZXJtYWwgXHUyMTkyIENoZW1pY2FsIFx1MjE5MiBOdWNsZWFyJyxcbiAgICAgICdQb3RlbnRpYWwgXHUyMTkyIEtpbmV0aWMgXHUyMTkyIEVsZWN0cmljYWwgKCsgVGhlcm1hbCknLFxuICAgICAgJ1NvdW5kIFx1MjE5MiBSYWRpYW50IFx1MjE5MiBDaGVtaWNhbCcsXG4gICAgXSxcbiAgICBhbnN3ZXI6ICdQb3RlbnRpYWwgXHUyMTkyIEtpbmV0aWMgXHUyMTkyIEVsZWN0cmljYWwgKCsgVGhlcm1hbCknLFxuICAgIGV4cGxhbmF0aW9uOiAnUTQ6IEVsZXZhdGVkIHdhdGVyIChQb3RlbnRpYWwpIGZhbGxzIGFuZCBzcGlucyBibGFkZXMgKEtpbmV0aWMpIHRvIGdlbmVyYXRlIEVsZWN0cmljaXR5LCB3aXRoIGZyaWN0aW9uIHByb2R1Y2luZyBhIGxpdHRsZSBUaGVybWFsIGVuZXJneS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENFTEVCUkFUSU9OX0NBTExPVVRTID0gW1xuICAnXHUyNkExIFBPV0VSIFNVUkdFISBOQUlMRUQgSVQhJyxcbiAgJ1x1RDgzRFx1REU4MCBFVVJFS0EhIENJUkNVSVQgRU5FUkdJWkVEIScsXG4gICdcdTI3MjggQlJJTExJQU5UIFNDSUVOQ0UhIEdSSUQgQk9PU1RFRCEnLFxuICAnXHVEODNEXHVERDBCIFZPTFRBR0UgTUFYRUQhIEFXRVNPTUUgV09SSyEnLFxuICAnXHVEODNDXHVERjFGIExBQiBHRU5JVVNFUyEgQ09ERSBVTkxPQ0tFRCEnLFxuICAnXHVEODNDXHVERkM2IE1BU1RFUiBTQ0lFTlRJU1RTISBDT1JFIElHTklURUQhJyxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRBY2Nlc3NDb2RlRGlzdHJhY3RvcnMocmVxdWlyZWRDb2RlOiBzdHJpbmcpOiBzdHJpbmdbXSB7XG4gIGNvbnN0IHBvb2wgPSBbJ0snLCAnOCcsICdUJywgJ0MnLCAnOScsICdYJywgJzQnLCAnRScsICdQJ107XG4gIGNvbnN0IHJlc3VsdCA9IFtyZXF1aXJlZENvZGVdO1xuICBmb3IgKGNvbnN0IGNoIG9mIHBvb2wpIHtcbiAgICBpZiAocmVzdWx0Lmxlbmd0aCA+PSA0KSBicmVhaztcbiAgICBpZiAoIXJlc3VsdC5pbmNsdWRlcyhjaCkpIHJlc3VsdC5wdXNoKGNoKTtcbiAgfVxuICAvLyBEZXRlcm1pbmlzdGljIHNodWZmbGUgYmFzZWQgb24gY2hhciBjb2RlXG4gIHJldHVybiByZXN1bHQuc29ydCgoYSwgYikgPT4gKChhLmNoYXJDb2RlQXQoMCkgKiA3KSAlIDEzKSAtICgoYi5jaGFyQ29kZUF0KDApICogNykgJSAxMykpO1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBDRUxFQlJBVElPTl9DQUxMT1VUUyxcbiAgU1RBVElPTlMsXG4gIFNUQVRJT05fMV9TQ0VOQVJJT1MsXG4gIFNUQVRJT05fMl9QUk9CTEVNUyxcbiAgU1RBVElPTl8zX0RFVklDRVMsXG4gIFNUQVRJT05fNF9EQVRBLFxuICBTVEFUSU9OXzVfQ09SUkVDVF9PUkRFUixcbiAgU1RBVElPTl81X0RJU1BMQVlfT1JERVIsXG4gIFNUQVRJT05fNV9OT0RFUyxcbiAgU1RBVElPTl81X1RSQU5TRkVSX1FVRVNUSU9OUyxcbiAgU1RBVElPTl82X01JTklfUVVJWixcbiAgVk9DQUJfVEVSTVMsXG4gIGdldEFjY2Vzc0NvZGVEaXN0cmFjdG9ycyxcbn0gZnJvbSAnLi9wdXp6bGVzJztcbmltcG9ydCB7IEdhbWVTdGF0ZVNuYXBzaG90LCBTdGF0aW9uQ29uZmlnIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlFdmVudHMge1xuICBzdGFydE1pc3Npb246ICgpID0+IHZvaWQ7XG4gIHJlc3RhcnRNaXNzaW9uOiAoKSA9PiB2b2lkO1xuICBjbG9zZVRlcm1pbmFsOiAoKSA9PiB2b2lkO1xuICBzdGF0aW9uU29sdmVkOiAoc3RhdGlvbklkOiBudW1iZXIpID0+IHZvaWQ7XG4gIHdyb25nQXR0ZW1wdDogKHN0YXRpb25JZDogbnVtYmVyKSA9PiB2b2lkO1xuICB0b2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xuICBwbGF5Q2xpY2s6ICgpID0+IHZvaWQ7XG4gIHBsYXlNaW5pQ2hpbWU6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBVSUNvbnRyb2xsZXIgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8VUlFdmVudHM+IHtcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSBtaXNzaW9uR3VpZGVSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlzc2lvbi1ndWlkZS1yb3cnKSE7XG4gIHByaXZhdGUgaHVkVGltZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRpbWVyJykhO1xuICBwcml2YXRlIGh1ZENvZGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jb2RlcycpITtcbiAgcHJpdmF0ZSBodWRQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcHJvZ3Jlc3MnKSE7XG4gIHByaXZhdGUgaHVkU3RlcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RlcC10YWcnKSE7XG4gIHByaXZhdGUgaHVkT2JqZWN0aXZlVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtb2JqZWN0aXZlLXRleHQnKSE7XG4gIHByaXZhdGUgaHVkRGlyUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGlyLXBpbGwnKSE7XG4gIHByaXZhdGUgaHVkQ29udHJvbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvbnRyb2xzJykhO1xuICBwcml2YXRlIGZsdWN0dWF0aW9uQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZsdWN0dWF0aW9uLWJhbm5lcicpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVm9jYWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXZvY2FiJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRlcm1pbmFsT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZXJtaW5hbC1vdmVybGF5JykhO1xuICBwcml2YXRlIHRlcm1pbmFsQ2FyZCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyN0ZXJtaW5hbC1vdmVybGF5IC50ZXJtaW5hbC1jYXJkJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGVybUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rlcm0tYmFkZ2UnKSE7XG4gIHByaXZhdGUgdGVybVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rlcm0tdGl0bGUnKSE7XG4gIHByaXZhdGUgdGVybVN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZXJtLXN1YicpITtcbiAgcHJpdmF0ZSB0ZXJtQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZXJtLWJvZHknKSE7XG4gIHByaXZhdGUgdGVybUZlZWRiYWNrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rlcm0tZmVlZGJhY2snKSE7XG4gIHByaXZhdGUgdGVybUFjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVybS1hY3Rpb25zJykhO1xuICBwcml2YXRlIGJ0blRlcm1DbG9zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGVybS1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRlcm1Wb2NhYiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGVybS12b2NhYicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdm9jYWJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZvY2FiLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdm9jYWJHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZvY2FiLWdyaWQnKSE7XG4gIHByaXZhdGUgYnRuVm9jYWJDbG9zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdm9jYWItY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGNvbmZldHRpTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29uZmV0dGktbGF5ZXInKSE7XG5cbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1iYWRnZScpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSBzdGF0VGltZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXRpbWUnKSE7XG4gIHByaXZhdGUgc3RhdEFjY3VyYWN5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtYWNjdXJhY3knKSE7XG4gIHByaXZhdGUgc3RhdENvZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1jb2RlJykhO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGN1cnJlbnRTdGF0aW9uSWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHZvY2FiT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGNvZGVHYXRlQ2xlYXJlZCA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBwcml2YXRlIGxvY2tvdXRSZW1haW5pbmcgPSAwO1xuICBwcml2YXRlIGxvY2tvdXRUb3RhbCA9IDM7XG4gIHByaXZhdGUgaXNDb2Fyc2VQb2ludGVyID0gZmFsc2U7XG5cbiAgLy8gUGVyLXN0YXRpb24gd3JvbmctYXR0ZW1wdCBjb3VudGVyIChhbnN3ZXJzIG9ubHkgcmV2ZWFsZWQgYWZ0ZXIgPj0gMiB3cm9uZyBhdHRlbXB0cylcbiAgcHJpdmF0ZSBzdGF0aW9uV3JvbmdBdHRlbXB0czogUmVjb3JkPG51bWJlciwgbnVtYmVyPiA9IHt9O1xuXG4gIC8vIFBlci1zdGF0aW9uIHRyYW5zaWVudCBzZWxlY3Rpb25zXG4gIHByaXZhdGUgczFDaG9pY2VzOiBSZWNvcmQ8c3RyaW5nLCAnS0UnIHwgJ1BFJz4gPSB7fTtcbiAgcHJpdmF0ZSBzMkNob2ljZXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcbiAgcHJpdmF0ZSBzM0Nob2ljZXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcbiAgcHJpdmF0ZSBzNFByaW5jaXBsZSA9ICcnO1xuICBwcml2YXRlIHM0Q2FsYyA9ICcnO1xuICBwcml2YXRlIHM0Q2FsYzIgPSAnJztcbiAgcHJpdmF0ZSBzNEZyaWN0aW9uID0gJyc7XG4gIHByaXZhdGUgczVTZXF1ZW5jZTogc3RyaW5nW10gPSBbXTtcbiAgcHJpdmF0ZSBzNUNob2ljZXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcbiAgcHJpdmF0ZSBzNkNob2ljZXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuaXNDb2Fyc2VQb2ludGVyID0gISF3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgdGhpcy5iaW5kU3RhdGljRXZlbnRzKCk7XG4gICAgdGhpcy5pbml0Q29kZVNsb3RzKCk7XG4gICAgdGhpcy5pbml0Vm9jYWJHbG9zc2FyeSgpO1xuICAgIHRoaXMudXBkYXRlQ29udHJvbENvcHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFN0YXRpY0V2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbWl0KCdwbGF5Q2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhcnRNaXNzaW9uJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVtaXQoJ3BsYXlDbGljaycpO1xuICAgICAgdGhpcy5jb2RlR2F0ZUNsZWFyZWQuY2xlYXIoKTtcbiAgICAgIHRoaXMucmVzZXRTZWxlY3Rpb25zKCk7XG4gICAgICB0aGlzLmVtaXQoJ3Jlc3RhcnRNaXNzaW9uJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blRlcm1DbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlVGVybWluYWwoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW1pdCgndG9nZ2xlTXV0ZScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Wb2NhYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICB0aGlzLnRvZ2dsZVZvY2FiKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blRlcm1Wb2NhYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5Wb2NhYigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Wb2NhYkNsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbWl0KCdwbGF5Q2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VWb2NhYigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy52b2NhYk92ZXJsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLnZvY2FiT3ZlcmxheSkge1xuICAgICAgICB0aGlzLmVtaXQoJ3BsYXlDbGljaycpO1xuICAgICAgICB0aGlzLmNsb3NlVm9jYWIoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgaWYgKHRoaXMudm9jYWJPcGVuKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZVZvY2FiKCk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5jdXJyZW50U3RhdGlvbklkICE9PSBudWxsKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZVRlcm1pbmFsKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdFZvY2FiR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy52b2NhYkdyaWQuaW5uZXJIVE1MID0gJyc7XG4gICAgVk9DQUJfVEVSTVMuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSAndm9jYWItaXRlbSc7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLXRlcm0tcm93XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLXRlcm1cIj4ke2l0ZW0udGVybX08L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInZvY2FiLXRhZ1wiPiR7aXRlbS50YWd9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInZvY2FiLWRlZlwiPiR7aXRlbS5kZWZpbml0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidm9jYWItZXhcIj48c3Ryb25nPkV4YW1wbGU6PC9zdHJvbmc+ICR7aXRlbS5leGFtcGxlfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMudm9jYWJHcmlkLmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIG9wZW5Wb2NhYigpOiB2b2lkIHtcbiAgICB0aGlzLnZvY2FiT3BlbiA9IHRydWU7XG4gICAgdGhpcy52b2NhYk92ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICB9XG5cbiAgcHVibGljIGNsb3NlVm9jYWIoKTogdm9pZCB7XG4gICAgdGhpcy52b2NhYk9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnZvY2FiT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlVm9jYWIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudm9jYWJPcGVuKSB0aGlzLmNsb3NlVm9jYWIoKTtcbiAgICBlbHNlIHRoaXMub3BlblZvY2FiKCk7XG4gIH1cblxuICBwdWJsaWMgaXNWb2NhYk9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMudm9jYWJPcGVuO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDb250cm9sQ29weSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pc0NvYXJzZVBvaW50ZXIpIHtcbiAgICAgIHRoaXMuaHVkQ29udHJvbHMuaW5uZXJIVE1MID1cbiAgICAgICAgJzxzcGFuPjxzcGFuIGNsYXNzPVwicDEtdGFnXCI+VG91Y2ggQ29udHJvbHM6PC9zcGFuPiBUYXAgZmxvb3IgdG8gd2FsayBcdTIwMjIgVGFwIGdsb3dpbmcgc3RhdGlvbiB0byBvcGVuIHRlcm1pbmFsPC9zcGFuPic7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0Q29kZVNsb3RzKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQ29kZXMuaW5uZXJIVE1MID0gJyc7XG4gICAgU1RBVElPTlMuZm9yRWFjaCgoc3QpID0+IHtcbiAgICAgIGNvbnN0IHNsb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHNsb3QuY2xhc3NOYW1lID0gJ2NvZGUtc2xvdCc7XG4gICAgICBzbG90LmlkID0gYGNvZGUtc2xvdC0ke3N0LmlkfWA7XG4gICAgICBzbG90LnRleHRDb250ZW50ID0gJz8nO1xuICAgICAgc2xvdC50aXRsZSA9IGBTdGF0aW9uICR7c3QuaWR9IENvZGVgO1xuICAgICAgdGhpcy5odWRDb2Rlcy5hcHBlbmRDaGlsZChzbG90KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZExhYmVsKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3IE1VVEUnIDogJ1x1RDgzRFx1REQwQSBTRlgnO1xuICB9XG5cbiAgcHVibGljIHJlc2V0U2VsZWN0aW9ucygpOiB2b2lkIHtcbiAgICB0aGlzLnMxQ2hvaWNlcyA9IHt9O1xuICAgIHRoaXMuczJDaG9pY2VzID0ge307XG4gICAgdGhpcy5zM0Nob2ljZXMgPSB7fTtcbiAgICB0aGlzLnM0UHJpbmNpcGxlID0gJyc7XG4gICAgdGhpcy5zNENhbGMgPSAnJztcbiAgICB0aGlzLnM0Q2FsYzIgPSAnJztcbiAgICB0aGlzLnM0RnJpY3Rpb24gPSAnJztcbiAgICB0aGlzLnM1U2VxdWVuY2UgPSBbXTtcbiAgICB0aGlzLnM1Q2hvaWNlcyA9IHt9O1xuICAgIHRoaXMuczZDaG9pY2VzID0ge307XG4gICAgdGhpcy5zdGF0aW9uV3JvbmdBdHRlbXB0cyA9IHt9O1xuICAgIHRoaXMubG9ja291dFJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy5jbG9zZVZvY2FiKCk7XG4gIH1cblxuICBwdWJsaWMgc3luY1N0YXRlKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IHBsYXlpbmcgPSBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgcGxheWluZyk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHBsYXlpbmcpO1xuICAgIHRoaXMubWlzc2lvbkd1aWRlUm93LmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBwbGF5aW5nKTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHN0YXRlLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndmljdG9yeScgfHwgc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnRlcm1pbmFsT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmNsb3NlVm9jYWIoKTtcbiAgICAgIHRoaXMuY3VycmVudFN0YXRpb25JZCA9IG51bGw7XG4gICAgICB0aGlzLnJlbmRlckVuZFNjcmVlbihzdGF0ZSk7XG4gICAgfVxuXG4gICAgLy8gVGltZXIgZm9ybWF0dGluZyBNTTpTU1xuICAgIGNvbnN0IHNlY3MgPSBNYXRoLm1heCgwLCBNYXRoLmNlaWwoc3RhdGUudGltZVJlbWFpbmluZ1NlYykpO1xuICAgIGNvbnN0IG1tID0gU3RyaW5nKE1hdGguZmxvb3Ioc2VjcyAvIDYwKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICBjb25zdCBzcyA9IFN0cmluZyhzZWNzICUgNjApLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgdGhpcy5odWRUaW1lci50ZXh0Q29udGVudCA9IGAke21tfToke3NzfWA7XG4gICAgdGhpcy5odWRUaW1lci5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuaW5nJywgc2VjcyA8PSAzMDAgJiYgc2VjcyA+IDYwKTtcbiAgICB0aGlzLmh1ZFRpbWVyLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHNlY3MgPD0gNjApO1xuXG4gICAgLy8gQ29kZSBzbG90c1xuICAgIGNvbnN0IG5leHRTdGF0aW9uSWQgPSBzdGF0ZS5zb2x2ZWRTdGF0aW9ucy5sZW5ndGggKyAxO1xuICAgIFNUQVRJT05TLmZvckVhY2goKHN0KSA9PiB7XG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjb2RlLXNsb3QtJHtzdC5pZH1gKTtcbiAgICAgIGlmICghZWwpIHJldHVybjtcbiAgICAgIGNvbnN0IHNvbHZlZCA9IHN0YXRlLnNvbHZlZFN0YXRpb25zLmluY2x1ZGVzKHN0LmlkKTtcbiAgICAgIGVsLnRleHRDb250ZW50ID0gc29sdmVkID8gc3QuY29kZUNoYXIgOiAnPyc7XG4gICAgICBlbC5jbGFzc0xpc3QudG9nZ2xlKCd1bmxvY2tlZCcsIHNvbHZlZCk7XG4gICAgICBlbC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtdGFyZ2V0JywgIXNvbHZlZCAmJiBzdC5pZCA9PT0gbmV4dFN0YXRpb25JZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmh1ZFByb2dyZXNzLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc29sdmVkU3RhdGlvbnMubGVuZ3RofSAvICR7U1RBVElPTlMubGVuZ3RofWA7XG5cbiAgICAvLyBEeW5hbWljIGNsZWFyIG1pc3Npb24gZ3VpZGUgJiBkaXJlY3Rpb24gaW5kaWNhdG9yXG4gICAgY29uc3QgbmV4dENmZyA9IFNUQVRJT05TLmZpbmQoKHMpID0+ICFzdGF0ZS5zb2x2ZWRTdGF0aW9ucy5pbmNsdWRlcyhzLmlkKSk7XG4gICAgaWYgKG5leHRDZmcpIHtcbiAgICAgIHRoaXMuaHVkU3RlcFRhZy50ZXh0Q29udGVudCA9IGBTVEVQICR7bmV4dENmZy5pZH0gT0YgJHtTVEFUSU9OUy5sZW5ndGh9YDtcbiAgICAgIGNvbnN0IGF0VGFyZ2V0ID1cbiAgICAgICAgc3RhdGUucGxheWVyLm5lYXJTdGF0aW9uSWQgPT09IG5leHRDZmcuaWQgfHwgc3RhdGUucGxheWVyMi5uZWFyU3RhdGlvbklkID09PSBuZXh0Q2ZnLmlkO1xuICAgICAgY29uc3Qgb3BlblByb21wdCA9IHRoaXMuaXNDb2Fyc2VQb2ludGVyID8gJ1RhcCB0aGUgdGVybWluYWwgdG8gT1BFTiEnIDogJ1ByZXNzIFtFXSBvciBbRU5URVJdIHRvIE9QRU4hJztcblxuICAgICAgaWYgKGF0VGFyZ2V0KSB7XG4gICAgICAgIHRoaXMuaHVkT2JqZWN0aXZlVGV4dC50ZXh0Q29udGVudCA9IGBBdCBTdGF0aW9uICR7bmV4dENmZy5pZH0gKCR7bmV4dENmZy5zaG9ydE5hbWV9KSBcdTIwMTQgJHtvcGVuUHJvbXB0fWA7XG4gICAgICAgIHRoaXMuaHVkRGlyUGlsbC50ZXh0Q29udGVudCA9ICdcdTI1QkMgT1BFTiBOT1cnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbWlkWCA9IChzdGF0ZS5wbGF5ZXIueCArIHN0YXRlLnBsYXllcjIueCkgKiAwLjU7XG4gICAgICAgIGNvbnN0IGdvUmlnaHQgPSBuZXh0Q2ZnLndvcmxkWCA+PSBtaWRYO1xuICAgICAgICB0aGlzLmh1ZE9iamVjdGl2ZVRleHQudGV4dENvbnRlbnQgPSBgR28gdG8gU3RhdGlvbiAke25leHRDZmcuaWR9OiAke25leHRDZmcuc2hvcnROYW1lfWA7XG4gICAgICAgIHRoaXMuaHVkRGlyUGlsbC50ZXh0Q29udGVudCA9IGdvUmlnaHQgPyAnR08gUklHSFQgXHUyMTkyJyA6ICdcdTIxOTAgR08gTEVGVCc7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaHVkU3RlcFRhZy50ZXh0Q29udGVudCA9IGAke1NUQVRJT05TLmxlbmd0aH0gLyAke1NUQVRJT05TLmxlbmd0aH0gT05MSU5FYDtcbiAgICAgIHRoaXMuaHVkT2JqZWN0aXZlVGV4dC50ZXh0Q29udGVudCA9IGBBbGwgJHtTVEFUSU9OUy5sZW5ndGh9IFN0YXRpb25zIE9ubGluZSBcdTIwMTQgRmFjaWxpdHkgUG93ZXIgUmVzdG9yZWQhYDtcbiAgICAgIHRoaXMuaHVkRGlyUGlsbC50ZXh0Q29udGVudCA9ICdcdTI2QTEgQ09NUExFVEUnO1xuICAgIH1cblxuICAgIC8vIFBvd2VyIGZsdWN0dWF0aW9uIHdhcm5pbmcgJiBhY3RpdmUgZW1lcmdlbmN5IGFsYXJtIGJhbm5lclxuICAgIGlmIChwbGF5aW5nICYmIHN0YXRlLmZsdWN0dWF0aW9uQWN0aXZlKSB7XG4gICAgICB0aGlzLmZsdWN0dWF0aW9uQmFubmVyLnRleHRDb250ZW50ID0gJ1x1RDgzRFx1REVBOCBCTEFDS09VVCBGTFVDVFVBVElPTiBcdTIwMTQgRU1FUkdFTkNZIEFMQVJNICYgUkVEIExJR0hUUyBBQ1RJVkUnO1xuICAgICAgdGhpcy5mbHVjdHVhdGlvbkJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJywgJ2FsYXJtLWFjdGl2ZScpO1xuICAgICAgdGhpcy5mbHVjdHVhdGlvbkJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd3YXJuaW5nLW1vZGUnKTtcbiAgICB9IGVsc2UgaWYgKHBsYXlpbmcgJiYgc3RhdGUuZmx1Y3R1YXRpb25XYXJuaW5nKSB7XG4gICAgICBjb25zdCB3YXJuU2VjID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHN0YXRlLmZsdWN0dWF0aW9uV2FybmluZ1NlYykpO1xuICAgICAgdGhpcy5mbHVjdHVhdGlvbkJhbm5lci50ZXh0Q29udGVudCA9IGBcdTI2QTAgUE9XRVIgRElQIElOICR7d2FyblNlY31zIFx1MjAxNCBFTUVSR0VOQ1kgTElHSFRTIFNUQU5ESU5HIEJZYDtcbiAgICAgIHRoaXMuZmx1Y3R1YXRpb25CYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScsICd3YXJuaW5nLW1vZGUnKTtcbiAgICAgIHRoaXMuZmx1Y3R1YXRpb25CYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnYWxhcm0tYWN0aXZlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZmx1Y3R1YXRpb25CYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICd3YXJuaW5nLW1vZGUnLCAnYWxhcm0tYWN0aXZlJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRpY2tMb2Nrb3V0KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5sb2Nrb3V0UmVtYWluaW5nIDw9IDApIHJldHVybjtcbiAgICB0aGlzLmxvY2tvdXRSZW1haW5pbmcgPSBNYXRoLm1heCgwLCB0aGlzLmxvY2tvdXRSZW1haW5pbmcgLSBkdCk7XG4gICAgY29uc3QgZmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2Nrb3V0LWJhci1maWxsJyk7XG4gICAgY29uc3Qgc2VjTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9ja291dC1zZWMtbGFiZWwnKTtcbiAgICBpZiAoZmlsbCkge1xuICAgICAgZmlsbC5zdHlsZS53aWR0aCA9IGAkeyh0aGlzLmxvY2tvdXRSZW1haW5pbmcgLyB0aGlzLmxvY2tvdXRUb3RhbCkgKiAxMDB9JWA7XG4gICAgfVxuICAgIGlmIChzZWNMYWJlbCkge1xuICAgICAgc2VjTGFiZWwudGV4dENvbnRlbnQgPSBgJHtNYXRoLmNlaWwodGhpcy5sb2Nrb3V0UmVtYWluaW5nKX1zYDtcbiAgICB9XG4gICAgaWYgKHRoaXMubG9ja291dFJlbWFpbmluZyA8PSAwKSB7XG4gICAgICBjb25zdCB2ZXJpZnlCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXZlcmlmeScpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmICh2ZXJpZnlCdG4pIHZlcmlmeUJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgaWYgKHNlY0xhYmVsKSBzZWNMYWJlbC50ZXh0Q29udGVudCA9ICdSZWFkeSBcdTIwMTQgVHJ5IEFnYWluISc7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldExvY2tvdXRSZW1haW5pbmcoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5sb2Nrb3V0UmVtYWluaW5nO1xuICB9XG5cbiAgcHVibGljIG9wZW5UZXJtaW5hbChzdGF0aW9uSWQ6IG51bWJlciwgc29sdmVkU3RhdGlvbnM6IG51bWJlcltdLCBjb29wQm9vc3Q6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBTVEFUSU9OUy5maW5kKChzKSA9PiBzLmlkID09PSBzdGF0aW9uSWQpO1xuICAgIGlmICghY2ZnKSByZXR1cm47XG5cbiAgICB0aGlzLmN1cnJlbnRTdGF0aW9uSWQgPSBzdGF0aW9uSWQ7XG4gICAgdGhpcy50ZXJtaW5hbENhcmQ/LmNsYXNzTGlzdC5yZW1vdmUoJ2NlbGVicmF0ZS1zdXJnZScpO1xuICAgIHRoaXMudGVybWluYWxPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnRlcm1GZWVkYmFjay5jbGFzc05hbWUgPSAnZmVlZGJhY2stYm94JztcbiAgICB0aGlzLnRlcm1GZWVkYmFjay5pbm5lckhUTUwgPSAnJztcblxuICAgIHRoaXMudGVybUJhZGdlLmlubmVySFRNTCA9XG4gICAgICBjZmcuc29sVGFnICsgKGNvb3BCb29zdCA/ICc8c3BhbiBjbGFzcz1cImNvb3AtYm9vc3QtcGlsbFwiPlx1MjZBMSBDTy1PUCBURUFNIEJPT1NUPC9zcGFuPicgOiAnJyk7XG4gICAgdGhpcy50ZXJtVGl0bGUudGV4dENvbnRlbnQgPSBjZmcuZnVsbFRpdGxlO1xuICAgIHRoaXMudGVybVN1Yi50ZXh0Q29udGVudCA9IGNmZy5zdWJ0aXRsZTtcblxuICAgIC8vIEFscmVhZHkgc29sdmVkP1xuICAgIGlmIChzb2x2ZWRTdGF0aW9ucy5pbmNsdWRlcyhzdGF0aW9uSWQpKSB7XG4gICAgICB0aGlzLnJlbmRlckFscmVhZHlTb2x2ZWQoY2ZnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBMb2NrZWQgYmVjYXVzZSBwcmV2aW91cyBzdGF0aW9uIG5vdCBzb2x2ZWQgeWV0P1xuICAgIGlmIChzdGF0aW9uSWQgPiAxICYmICFzb2x2ZWRTdGF0aW9ucy5pbmNsdWRlcyhzdGF0aW9uSWQgLSAxKSkge1xuICAgICAgdGhpcy50ZXJtQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJibHVlcHJpbnQtYm94XCIgc3R5bGU9XCJib3JkZXItY29sb3I6IHZhcigtLWFtYmVyKTtcIj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjIxcHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiNmYmJmMjQ7bWFyZ2luLWJvdHRvbTo4cHg7XCI+XG4gICAgICAgICAgICBcdUQ4M0RcdUREMTIgVEVSTUlOQUwgTE9DS0VEIFx1MjAxNCBTT0xWRSBTVEFUSU9OICR7c3RhdGlvbklkIC0gMX0gRklSU1RcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2NvbG9yOiNlNmY0ZmY7bGluZS1oZWlnaHQ6MS41O1wiPlxuICAgICAgICAgICAgV2FsayBiYWNrIHRvIDxzdHJvbmc+U3RhdGlvbiAke3N0YXRpb25JZCAtIDF9PC9zdHJvbmc+IGFuZCBzb2x2ZSBpdHMgZW5lcmd5IGNoYWxsZW5nZSB0byB1bmxvY2sgdGhlIHNlY3VyaXR5IGNvZGUgZm9yIHRoaXMgY29uc29sZS5cbiAgICAgICAgICA8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMudGVybUFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gTmVlZHMgcXVpY2sgQWNjZXNzIENvZGUgY29uZmlybWF0aW9uIGZyb20gcHJldmlvdXMgc3RhdGlvbj9cbiAgICBpZiAoY2ZnLnJlcXVpcmVkQ29kZSAmJiAhdGhpcy5jb2RlR2F0ZUNsZWFyZWQuaGFzKHN0YXRpb25JZCkpIHtcbiAgICAgIHRoaXMucmVuZGVyQWNjZXNzQ29kZUdhdGUoY2ZnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlclB1enpsZUJvZHkoY2ZnKTtcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZVRlcm1pbmFsKCk6IHZvaWQge1xuICAgIHRoaXMudGVybWluYWxPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnRlcm1pbmFsQ2FyZD8uY2xhc3NMaXN0LnJlbW92ZSgnY2VsZWJyYXRlLXN1cmdlJyk7XG4gICAgdGhpcy5jdXJyZW50U3RhdGlvbklkID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ2Nsb3NlVGVybWluYWwnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWxyZWFkeVNvbHZlZChjZmc6IFN0YXRpb25Db25maWcpOiB2b2lkIHtcbiAgICB0aGlzLnRlcm1Cb2R5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJibHVlcHJpbnQtYm94XCIgc3R5bGU9XCJib3JkZXItY29sb3I6IHZhcigtLWVtZXJhbGQpO1wiPlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjIycHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiM2ZWU3Yjc7bWFyZ2luLWJvdHRvbTo4cHg7XCI+XG4gICAgICAgICAgXHUyNzEzIFNUQVRJT04gJHtjZmcuaWR9IE9OTElORSBcdTIwMTQgQ0lSQ1VJVCBFTkVSR0laRURcbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOjE4cHg7Y29sb3I6I2QxZmFlNTtsaW5lLWhlaWdodDoxLjU7XCI+XG4gICAgICAgICAgT3ZlcnJpZGUgQ29kZSBDaGFyYWN0ZXIgUmVjb3ZlcmVkOiA8c3Ryb25nIHN0eWxlPVwiZm9udC1mYW1pbHk6dmFyKC0tZm9udC1tb25vKTtmb250LXNpemU6MjZweDtjb2xvcjojZmZmO21hcmdpbi1sZWZ0OjZweDtcIj5bICR7Y2ZnLmNvZGVDaGFyfSBdPC9zdHJvbmc+XG4gICAgICAgIDwvcD5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy50ZXJtQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWNjZXNzQ29kZUdhdGUoY2ZnOiBTdGF0aW9uQ29uZmlnKTogdm9pZCB7XG4gICAgY29uc3Qgb3B0aW9ucyA9IGdldEFjY2Vzc0NvZGVEaXN0cmFjdG9ycyhjZmcucmVxdWlyZWRDb2RlISk7XG4gICAgdGhpcy50ZXJtQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGlyZWN0aW9uLWNhbGxvdXRcIj5cbiAgICAgICAgRElSRUNUSU9OOiBMb29rIGF0IHRoZSBncmVlbiA8c3Ryb25nPkdyaWQgQ29kZTwvc3Ryb25nPiBiYXIgYXQgdGhlIHRvcCBvZiB0aGUgc2NyZWVuIGFuZCBjbGljayB0aGUgY29kZSB1bmxvY2tlZCBhdCBTdGF0aW9uICR7Y2ZnLmlkIC0gMX0uXG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJibHVlcHJpbnQtYm94XCI+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MjBweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzY3ZThmOTttYXJnaW4tYm90dG9tOjEwcHg7XCI+XG4gICAgICAgICAgXHVEODNEXHVERDEwIFNFQ1VSSVRZIE9WRVJSSURFIFx1MjAxNCBFTlRFUiBTVEFUSU9OICR7Y2ZnLmlkIC0gMX0gQ09ERVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm9wdGlvbnMtZ3JpZFwiIGlkPVwiY29kZS1nYXRlLWdyaWRcIj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgY29uc3QgZ3JpZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2RlLWdhdGUtZ3JpZCcpITtcbiAgICBvcHRpb25zLmZvckVhY2goKGNoKSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ29wdGlvbi1jYXJkJztcbiAgICAgIGJ0bi5zdHlsZS5mb250RmFtaWx5ID0gJ3ZhcigtLWZvbnQtbW9ubyknO1xuICAgICAgYnRuLnN0eWxlLmZvbnRTaXplID0gJzI4cHgnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gY2g7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmxvY2tvdXRSZW1haW5pbmcgPiAwKSByZXR1cm47XG4gICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgIGlmIChjaCA9PT0gY2ZnLnJlcXVpcmVkQ29kZSkge1xuICAgICAgICAgIHRoaXMuY29kZUdhdGVDbGVhcmVkLmFkZChjZmcuaWQpO1xuICAgICAgICAgIHRoaXMuZW1pdCgncGxheU1pbmlDaGltZScpO1xuICAgICAgICAgIHRoaXMudGVybUZlZWRiYWNrLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1ib3gnO1xuICAgICAgICAgIHRoaXMucmVuZGVyUHV6emxlQm9keShjZmcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuaGFuZGxlV3JvbmdBdHRlbXB0KFxuICAgICAgICAgICAgY2ZnLmlkLFxuICAgICAgICAgICAgYENvZGUgXCIke2NofVwiIGRpZCBub3QgbWF0Y2guIExvb2sgdXAgYXQgdGhlIGdsb3dpbmcgZ3JlZW4gR3JpZCBDb2RlIHNsb3QgZm9yIFN0YXRpb24gJHtjZmcuaWQgLSAxfSBhbmQgdHJ5IGFnYWluIWAsXG4gICAgICAgICAgICBgQ2hlY2sgdGhlIHRvcCBHcmlkIENvZGUgYmFyIFx1MjAxNCBTdGF0aW9uICR7Y2ZnLmlkIC0gMX0gdW5sb2NrZWQgY29kZSBcIiR7Y2ZnLnJlcXVpcmVkQ29kZX1cIi4gU2VsZWN0IFwiJHtjZmcucmVxdWlyZWRDb2RlfVwiIHRvIG9wZW4gdGhlIHRlcm1pbmFsIWBcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGdyaWQuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgICB0aGlzLnRlcm1BY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQdXp6bGVCb2R5KGNmZzogU3RhdGlvbkNvbmZpZyk6IHZvaWQge1xuICAgIHRoaXMudGVybUJvZHkuaW5uZXJIVE1MID0gJyc7XG4gICAgdGhpcy50ZXJtQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmIChjZmcuaWQgPT09IDEpIHRoaXMucmVuZGVyU3RhdGlvbjEoKTtcbiAgICBlbHNlIGlmIChjZmcuaWQgPT09IDIpIHRoaXMucmVuZGVyU3RhdGlvbjIoKTtcbiAgICBlbHNlIGlmIChjZmcuaWQgPT09IDMpIHRoaXMucmVuZGVyU3RhdGlvbjMoKTtcbiAgICBlbHNlIGlmIChjZmcuaWQgPT09IDQpIHRoaXMucmVuZGVyU3RhdGlvbjQoKTtcbiAgICBlbHNlIGlmIChjZmcuaWQgPT09IDUpIHRoaXMucmVuZGVyU3RhdGlvbjUoKTtcbiAgICBlbHNlIGlmIChjZmcuaWQgPT09IDYpIHRoaXMucmVuZGVyU3RhdGlvbjYoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RhdGlvbjEoKTogdm9pZCB7XG4gICAgY29uc3Qgd3JhcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNvbnN0IGRpciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRpci5jbGFzc05hbWUgPSAnZGlyZWN0aW9uLWNhbGxvdXQnO1xuICAgIGRpci50ZXh0Q29udGVudCA9IGBESVJFQ1RJT046IENob29zZSBLaW5ldGljIChLRSA9IG1vdGlvbikgb3IgUG90ZW50aWFsIChQRSA9IHN0b3JlZCkgZm9yIGFsbCAke1NUQVRJT05fMV9TQ0VOQVJJT1MubGVuZ3RofSBpdGVtcywgdGhlbiBjbGljayBWZXJpZnkgJiBVbmxvY2sgQ29kZS5gO1xuICAgIHdyYXAuYXBwZW5kQ2hpbGQoZGlyKTtcblxuICAgIFNUQVRJT05fMV9TQ0VOQVJJT1MuZm9yRWFjaCgoc2MpID0+IHtcbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcm93LmNsYXNzTmFtZSA9ICdzY2VuYXJpby1yb3cnO1xuICAgICAgcm93LmlubmVySFRNTCA9IGA8ZGl2IGNsYXNzPVwic2NlbmFyaW8tdGV4dFwiPjxzdHJvbmc+JHtzYy5sYWJlbH06PC9zdHJvbmc+ICR7c2MuZGVzY308L2Rpdj5gO1xuICAgICAgY29uc3QgZ3JvdXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGdyb3VwLmNsYXNzTmFtZSA9ICdjaG9pY2UtZ3JvdXAnO1xuXG4gICAgICAoWydLRScsICdQRSddIGFzIGNvbnN0KS5mb3JFYWNoKCh2YWwpID0+IHtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bicgKyAodGhpcy5zMUNob2ljZXNbc2MuaWRdID09PSB2YWwgPyAnIHNlbGVjdGVkJyA6ICcnKTtcbiAgICAgICAgYnRuLnRleHRDb250ZW50ID0gdmFsID09PSAnS0UnID8gJ0tpbmV0aWMgKEtFKScgOiAnUG90ZW50aWFsIChQRSknO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5lbWl0KCdwbGF5Q2xpY2snKTtcbiAgICAgICAgICB0aGlzLnMxQ2hvaWNlc1tzYy5pZF0gPSB2YWw7XG4gICAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uMSgpO1xuICAgICAgICB9KTtcbiAgICAgICAgZ3JvdXAuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgIH0pO1xuICAgICAgcm93LmFwcGVuZENoaWxkKGdyb3VwKTtcbiAgICAgIHdyYXAuYXBwZW5kQ2hpbGQocm93KTtcbiAgICB9KTtcbiAgICB0aGlzLnRlcm1Cb2R5LmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMudGVybUJvZHkuYXBwZW5kQ2hpbGQod3JhcCk7XG4gICAgdGhpcy50ZXJtQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIHRoaXMuYWRkVmVyaWZ5QnV0dG9uKCgpID0+IHtcbiAgICAgIGNvbnN0IHVuYW5zd2VyZWQgPSBTVEFUSU9OXzFfU0NFTkFSSU9TLnNvbWUoKHMpID0+ICF0aGlzLnMxQ2hvaWNlc1tzLmlkXSk7XG4gICAgICBpZiAodW5hbnN3ZXJlZCkge1xuICAgICAgICB0aGlzLnNob3dJbmxpbmVJbmZvKGBTZWxlY3QgS2luZXRpYyAoS0UpIG9yIFBvdGVudGlhbCAoUEUpIGZvciBhbGwgJHtTVEFUSU9OXzFfU0NFTkFSSU9TLmxlbmd0aH0gc2NlbmFyaW9zIGZpcnN0LmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBjb3JyZWN0Q291bnQgPSBTVEFUSU9OXzFfU0NFTkFSSU9TLmZpbHRlcigocykgPT4gdGhpcy5zMUNob2ljZXNbcy5pZF0gPT09IHMuYW5zd2VyKS5sZW5ndGg7XG4gICAgICBpZiAoY29ycmVjdENvdW50ID09PSBTVEFUSU9OXzFfU0NFTkFSSU9TLmxlbmd0aCkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlU3RhdGlvbihcbiAgICAgICAgICAxLFxuICAgICAgICAgICdTcG90IG9uISBQb3RlbnRpYWwgRW5lcmd5IChQRSkgaXMgc3RvcmVkIGR1ZSB0byBoZWlnaHQgb3IgdGVuc2lvbiAoY29hc3RlciBhdCBwZWFrLCBjb21wcmVzc2VkIHNwcmluZywgc3RyZXRjaGVkIGJhbmQpLCB3aGlsZSBLaW5ldGljIEVuZXJneSAoS0UpIGlzIGVuZXJneSBvZiBtb3Rpb24gKHJvbGxpbmcgY2FydCwgc3Bpbm5pbmcgd2luZCBmYW4pLidcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGFuc3dlcktleSA9IFNUQVRJT05fMV9TQ0VOQVJJT1MubWFwKChzKSA9PiBgJHtzLmxhYmVsfSA9ICR7cy5hbnN3ZXJ9YCkuam9pbignIFx1MjAyMiAnKTtcbiAgICAgICAgdGhpcy5oYW5kbGVXcm9uZ0F0dGVtcHQoXG4gICAgICAgICAgMSxcbiAgICAgICAgICBgWW91IGdvdCAke2NvcnJlY3RDb3VudH0gb2YgJHtTVEFUSU9OXzFfU0NFTkFSSU9TLmxlbmd0aH0gcmlnaHQhIEhpbnQ6IEFzayB5b3Vyc2VsZiBcdTIwMTQgaXMgdGhlIG9iamVjdCBhY3RpdmVseSBNT1ZJTkcgKEtFKSBvciBpcyBlbmVyZ3kgU1RPUkVEIHdoaWxlIGhlbGQgc3RpbGwgKFBFKT8gT3BlbiBcdUQ4M0RcdURDRDYgVm9jYWIgaWYgeW91IHdhbnQgYSBxdWljayByZWZyZXNoZXIuYCxcbiAgICAgICAgICBgPHN0cm9uZz5BbnN3ZXIgR3VpZGU6PC9zdHJvbmc+ICR7YW5zd2VyS2V5fS48YnI+S2luZXRpYyBFbmVyZ3kgKEtFKSA9IG1vdGlvbjsgUG90ZW50aWFsIEVuZXJneSAoUEUpID0gc3RvcmVkIGVuZXJneSBmcm9tIGhlaWdodCBvciBzdHJldGNoaW5nL2NvbXByZXNzaW5nLmBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RhdGlvbjIoKTogdm9pZCB7XG4gICAgY29uc3Qgd3JhcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNvbnN0IGRpciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRpci5jbGFzc05hbWUgPSAnZGlyZWN0aW9uLWNhbGxvdXQnO1xuICAgIGRpci50ZXh0Q29udGVudCA9IGBESVJFQ1RJT046IFVzZSB0aGUga2luZXRpYyBlbmVyZ3kgZm9ybXVsYSB0byBzb2x2ZSBhbGwgJHtTVEFUSU9OXzJfUFJPQkxFTVMubGVuZ3RofSBjYWxjdWxhdGlvbnMgKHNxdWFyZSB2ZWxvY2l0eSBmaXJzdCEpLCB0aGVuIGNsaWNrIFZlcmlmeSAmIFVubG9jayBDb2RlLmA7XG4gICAgd3JhcC5hcHBlbmRDaGlsZChkaXIpO1xuXG4gICAgY29uc3QgZm9ybXVsYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGZvcm11bGEuY2xhc3NOYW1lID0gJ2Zvcm11bGEtYmFubmVyJztcbiAgICBmb3JtdWxhLnRleHRDb250ZW50ID0gJ0ZPUk1VTEE6ICBLRSA9IFx1MDBCRCBcdTAwRDcgbSBcdTAwRDcgdlx1MDBCMiAgIChKb3VsZXMpJztcbiAgICB3cmFwLmFwcGVuZENoaWxkKGZvcm11bGEpO1xuXG4gICAgU1RBVElPTl8yX1BST0JMRU1TLmZvckVhY2goKHByb2IsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgYm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBib3guY2xhc3NOYW1lID0gJ2JsdWVwcmludC1ib3gnO1xuICAgICAgYm94LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2NvbG9yOiNmMGY5ZmY7bWFyZ2luLWJvdHRvbTo4cHg7bGluZS1oZWlnaHQ6MS40O1wiPlxuICAgICAgICAgIDxzdHJvbmc+Q2FsY3VsYXRpb24gJHtpZHggKyAxfTo8L3N0cm9uZz4gJHtwcm9iLnByb21wdH1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LWZhbWlseTp2YXIoLS1mb250LW1vbm8pO2ZvbnQtc2l6ZToxNnB4O2NvbG9yOiM2N2U4Zjk7bWFyZ2luLWJvdHRvbToxMHB4O1wiPlxuICAgICAgICAgIEdJVkVOOiAke3Byb2IuZ2l2ZW59XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGNvbnN0IGdyaWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGdyaWQuY2xhc3NOYW1lID0gJ29wdGlvbnMtZ3JpZCc7XG4gICAgICBwcm9iLm9wdGlvbnMuZm9yRWFjaCgob3B0KSA9PiB7XG4gICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICBidG4uY2xhc3NOYW1lID0gJ29wdGlvbi1jYXJkJyArICh0aGlzLnMyQ2hvaWNlc1twcm9iLmlkXSA9PT0gb3B0ID8gJyBzZWxlY3RlZCcgOiAnJyk7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IG9wdDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zMkNob2ljZXNbcHJvYi5pZF0gPSBvcHQ7XG4gICAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uMigpO1xuICAgICAgICB9KTtcbiAgICAgICAgZ3JpZC5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfSk7XG4gICAgICBib3guYXBwZW5kQ2hpbGQoZ3JpZCk7XG4gICAgICB3cmFwLmFwcGVuZENoaWxkKGJveCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRlcm1Cb2R5LmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMudGVybUJvZHkuYXBwZW5kQ2hpbGQod3JhcCk7XG4gICAgdGhpcy50ZXJtQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIHRoaXMuYWRkVmVyaWZ5QnV0dG9uKCgpID0+IHtcbiAgICAgIGNvbnN0IHVuYW5zd2VyZWQgPSBTVEFUSU9OXzJfUFJPQkxFTVMuc29tZSgocCkgPT4gIXRoaXMuczJDaG9pY2VzW3AuaWRdKTtcbiAgICAgIGlmICh1bmFuc3dlcmVkKSB7XG4gICAgICAgIHRoaXMuc2hvd0lubGluZUluZm8oYENob29zZSBhbiBhbnN3ZXIgZm9yIGFsbCAke1NUQVRJT05fMl9QUk9CTEVNUy5sZW5ndGh9IGtpbmV0aWMgZW5lcmd5IHByb2JsZW1zIGZpcnN0LmApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCB3cm9uZ1Byb2JzID0gU1RBVElPTl8yX1BST0JMRU1TLmZpbHRlcigocCkgPT4gdGhpcy5zMkNob2ljZXNbcC5pZF0gIT09IHAuYW5zd2VyKTtcbiAgICAgIGNvbnN0IGNvcnJlY3RDb3VudCA9IFNUQVRJT05fMl9QUk9CTEVNUy5sZW5ndGggLSB3cm9uZ1Byb2JzLmxlbmd0aDtcbiAgICAgIGlmICh3cm9uZ1Byb2JzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlU3RhdGlvbihcbiAgICAgICAgICAyLFxuICAgICAgICAgICdFeGFjdCBjYWxjdWxhdGlvbnMhIDE4IEosIDI1IEosIDEyIEosIGFuZCA0XHUwMEQ3IHdoZW4gdmVsb2NpdHkgZG91YmxlcyBcdTIwMTQgc3F1YXJpbmcgdmVsb2NpdHkgKHZcdTAwQjIpIGhhcyB0aGUgYmlnZ2VzdCBlZmZlY3Qgb24ga2luZXRpYyBlbmVyZ3khJ1xuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgcmV2ZWFsVGV4dCA9IHdyb25nUHJvYnMubWFwKChwKSA9PiBwLmV4cGxhbmF0aW9uKS5qb2luKCc8YnI+Jyk7XG4gICAgICAgIHRoaXMuaGFuZGxlV3JvbmdBdHRlbXB0KFxuICAgICAgICAgIDIsXG4gICAgICAgICAgYFlvdSBnb3QgJHtjb3JyZWN0Q291bnR9IG9mICR7U1RBVElPTl8yX1BST0JMRU1TLmxlbmd0aH0gcmlnaHQhIEhpbnQ6IEZvbGxvdyBvcmRlciBvZiBvcGVyYXRpb25zIFx1MjAxNCBzcXVhcmUgdmVsb2NpdHkgKHYgXHUwMEQ3IHYpIGZpcnN0LCB0aGVuIG11bHRpcGx5IGJ5IFx1MDBCRCBhbmQgbWFzcy4gQ2hlY2sgaG93IHNxdWFyaW5nIGFmZmVjdHMgZG91YmxlZCBzcGVlZCFgLFxuICAgICAgICAgIGA8c3Ryb25nPlN0ZXAtYnktU3RlcCBBbnN3ZXIgR3VpZGU6PC9zdHJvbmc+PGJyPiR7cmV2ZWFsVGV4dH1gXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN0YXRpb24zKCk6IHZvaWQge1xuICAgIGNvbnN0IHdyYXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjb25zdCBkaXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBkaXIuY2xhc3NOYW1lID0gJ2RpcmVjdGlvbi1jYWxsb3V0JztcbiAgICBkaXIudGV4dENvbnRlbnQgPSBgRElSRUNUSU9OOiBQaWNrIHRoZSBtYXRjaGluZyBlbmVyZ3kgdHJhbnNmb3JtYXRpb24gKElucHV0IFx1MjE5MiBPdXRwdXQpIGZvciBhbGwgJHtTVEFUSU9OXzNfREVWSUNFUy5sZW5ndGh9IGRldmljZXMsIHRoZW4gY2xpY2sgVmVyaWZ5ICYgVW5sb2NrIENvZGUuYDtcbiAgICB3cmFwLmFwcGVuZENoaWxkKGRpcik7XG5cbiAgICBTVEFUSU9OXzNfREVWSUNFUy5mb3JFYWNoKChkZXYpID0+IHtcbiAgICAgIGNvbnN0IGJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgYm94LmNsYXNzTmFtZSA9ICdibHVlcHJpbnQtYm94JztcbiAgICAgIGJveC5pbm5lckhUTUwgPSBgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOXB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojNjdlOGY5O21hcmdpbi1ib3R0b206MTBweDtcIj5cdTI2QTEgJHtkZXYuZGV2aWNlfTwvZGl2PmA7XG4gICAgICBjb25zdCBncm91cCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZ3JvdXAuY2xhc3NOYW1lID0gJ2Nob2ljZS1ncm91cCc7XG4gICAgICBkZXYub3B0aW9ucy5mb3JFYWNoKChvcHQpID0+IHtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bicgKyAodGhpcy5zM0Nob2ljZXNbZGV2LmlkXSA9PT0gb3B0ID8gJyBzZWxlY3RlZCcgOiAnJyk7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IG9wdDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zM0Nob2ljZXNbZGV2LmlkXSA9IG9wdDtcbiAgICAgICAgICB0aGlzLnJlbmRlclN0YXRpb24zKCk7XG4gICAgICAgIH0pO1xuICAgICAgICBncm91cC5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfSk7XG4gICAgICBib3guYXBwZW5kQ2hpbGQoZ3JvdXApO1xuICAgICAgd3JhcC5hcHBlbmRDaGlsZChib3gpO1xuICAgIH0pO1xuXG4gICAgdGhpcy50ZXJtQm9keS5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLnRlcm1Cb2R5LmFwcGVuZENoaWxkKHdyYXApO1xuXG4gICAgdGhpcy5hZGRWZXJpZnlCdXR0b24oKCkgPT4ge1xuICAgICAgY29uc3QgdW5hbnN3ZXJlZCA9IFNUQVRJT05fM19ERVZJQ0VTLnNvbWUoKGQpID0+ICF0aGlzLnMzQ2hvaWNlc1tkLmlkXSk7XG4gICAgICBpZiAodW5hbnN3ZXJlZCkge1xuICAgICAgICB0aGlzLnNob3dJbmxpbmVJbmZvKGBTZWxlY3QgYW4gZW5lcmd5IHRyYW5zZm9ybWF0aW9uIGZvciBhbGwgJHtTVEFUSU9OXzNfREVWSUNFUy5sZW5ndGh9IGRldmljZXMgZmlyc3QuYCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNvcnJlY3RDb3VudCA9IFNUQVRJT05fM19ERVZJQ0VTLmZpbHRlcigoZCkgPT4gdGhpcy5zM0Nob2ljZXNbZC5pZF0gPT09IGQuYW5zd2VyKS5sZW5ndGg7XG4gICAgICBpZiAoY29ycmVjdENvdW50ID09PSBTVEFUSU9OXzNfREVWSUNFUy5sZW5ndGgpIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZVN0YXRpb24oXG4gICAgICAgICAgMyxcbiAgICAgICAgICAnQWxsIDUgY2lyY3VpdHMgYWxpZ25lZCEgWW91IHRyYWNlZCByYWRpYW50LCBlbGVjdHJpY2FsLCB0aGVybWFsLCBjaGVtaWNhbCwgYW5kIG1lY2hhbmljYWwgdHJhbnNmb3JtYXRpb25zIGxpa2Ugc2Vhc29uZWQgZW5lcmd5IGVuZ2luZWVycy4nXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBhbnN3ZXJLZXkgPSBTVEFUSU9OXzNfREVWSUNFUy5tYXAoKGQpID0+IGAke2QuZGV2aWNlfTogJHtkLmFuc3dlcn1gKS5qb2luKCc8YnI+Jyk7XG4gICAgICAgIHRoaXMuaGFuZGxlV3JvbmdBdHRlbXB0KFxuICAgICAgICAgIDMsXG4gICAgICAgICAgYFlvdSBnb3QgJHtjb3JyZWN0Q291bnR9IG9mICR7U1RBVElPTl8zX0RFVklDRVMubGVuZ3RofSByaWdodCEgSGludDogVHJhY2Ugd2hhdCBlbmVyZ3kgZm9ybSBnb2VzIElOIChsaWdodCwgZWxlY3RyaWNpdHksIGZ1ZWwvYmF0dGVyeSBjaGVtaWNhbCkgYW5kIHdoYXQgdXNlZnVsIG91dHB1dCBjb21lcyBPVVQgKGhlYXQsIG1vdGlvbiwgbGlnaHQsIGVsZWN0cmljaXR5KS5gLFxuICAgICAgICAgIGA8c3Ryb25nPlRyYW5zZm9ybWF0aW9uIEFuc3dlciBHdWlkZTo8L3N0cm9uZz48YnI+JHthbnN3ZXJLZXl9YFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTdGF0aW9uNCgpOiB2b2lkIHtcbiAgICBjb25zdCB3cmFwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgd3JhcC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGlyZWN0aW9uLWNhbGxvdXRcIj5cbiAgICAgICAgRElSRUNUSU9OOiBBbnN3ZXIgYWxsIDQgcGFydHMgKEFcdTIwMTNEKSB1c2luZyB0aGUgTGF3IG9mIENvbnNlcnZhdGlvbiBvZiBFbmVyZ3kgKFRvdGFsIEVuZXJneSA9IFBFICsgS0UpLCB0aGVuIGNsaWNrIFZlcmlmeSAmYW1wOyBVbmxvY2sgQ29kZS5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZXJneS1iYXJzXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlYmFyLWNvbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlYmFyLWZpbGxcIiBzdHlsZT1cImhlaWdodDo4MnB4O2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZywjMjJkM2VlLCMwMjg0YzcpO1wiPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlYmFyLWxhYmVsXCI+VG90YWw6IDEwMCBKPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZWJhci1jb2xcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWJhci1maWxsXCIgc3R5bGU9XCJoZWlnaHQ6MzBweDtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxODBkZWcsI2Y1OWUwYiwjZDk3NzA2KTtcIj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWJhci1sYWJlbFwiPlBFOiAzNSBKPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZWJhci1jb2xcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWJhci1maWxsXCIgc3R5bGU9XCJoZWlnaHQ6NTJweDtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxODBkZWcsIzM0ZDM5OSwjMDU5NjY5KTtib3JkZXI6MnB4IGRhc2hlZCAjZmZmO1wiPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlYmFyLWxhYmVsXCI+S0U6ID8gSjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICAvLyBQYXJ0IEFcbiAgICBjb25zdCBib3hBID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYm94QS5jbGFzc05hbWUgPSAnYmx1ZXByaW50LWJveCc7XG4gICAgYm94QS5pbm5lckhUTUwgPSBgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojZjBmOWZmO21hcmdpbi1ib3R0b206MTBweDtsaW5lLWhlaWdodDoxLjQ7XCI+UGFydCBBOiAke1NUQVRJT05fNF9EQVRBLnByaW5jaXBsZVF1ZXN0aW9ufTwvZGl2PmA7XG4gICAgY29uc3QgbGlzdEEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBsaXN0QS5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgIGxpc3RBLnN0eWxlLmZsZXhEaXJlY3Rpb24gPSAnY29sdW1uJztcbiAgICBsaXN0QS5zdHlsZS5nYXAgPSAnOXB4JztcbiAgICBTVEFUSU9OXzRfREFUQS5wcmluY2lwbGVPcHRpb25zLmZvckVhY2goKG9wdCkgPT4ge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdjaG9pY2UtYnRuJyArICh0aGlzLnM0UHJpbmNpcGxlID09PSBvcHQgPyAnIHNlbGVjdGVkJyA6ICcnKTtcbiAgICAgIGJ0bi5zdHlsZS50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBvcHQ7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgIHRoaXMuczRQcmluY2lwbGUgPSBvcHQ7XG4gICAgICAgIHRoaXMucmVuZGVyU3RhdGlvbjQoKTtcbiAgICAgIH0pO1xuICAgICAgbGlzdEEuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgICBib3hBLmFwcGVuZENoaWxkKGxpc3RBKTtcbiAgICB3cmFwLmFwcGVuZENoaWxkKGJveEEpO1xuXG4gICAgLy8gUGFydCBCXG4gICAgY29uc3QgYm94QiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJveEIuY2xhc3NOYW1lID0gJ2JsdWVwcmludC1ib3gnO1xuICAgIGJveEIuaW5uZXJIVE1MID0gYDxkaXYgc3R5bGU9XCJmb250LXNpemU6MThweDtmb250LXdlaWdodDo3MDA7Y29sb3I6I2YwZjlmZjttYXJnaW4tYm90dG9tOjEwcHg7bGluZS1oZWlnaHQ6MS40O1wiPlBhcnQgQjogJHtTVEFUSU9OXzRfREFUQS5jYWxjUXVlc3Rpb259PC9kaXY+YDtcbiAgICBjb25zdCBncmlkQiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGdyaWRCLmNsYXNzTmFtZSA9ICdvcHRpb25zLWdyaWQnO1xuICAgIFNUQVRJT05fNF9EQVRBLmNhbGNPcHRpb25zLmZvckVhY2goKG9wdCkgPT4ge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdvcHRpb24tY2FyZCcgKyAodGhpcy5zNENhbGMgPT09IG9wdCA/ICcgc2VsZWN0ZWQnIDogJycpO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gb3B0O1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmVtaXQoJ3BsYXlDbGljaycpO1xuICAgICAgICB0aGlzLnM0Q2FsYyA9IG9wdDtcbiAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uNCgpO1xuICAgICAgfSk7XG4gICAgICBncmlkQi5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICAgIGJveEIuYXBwZW5kQ2hpbGQoZ3JpZEIpO1xuICAgIHdyYXAuYXBwZW5kQ2hpbGQoYm94Qik7XG5cbiAgICAvLyBQYXJ0IENcbiAgICBjb25zdCBib3hDID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYm94Qy5jbGFzc05hbWUgPSAnYmx1ZXByaW50LWJveCc7XG4gICAgYm94Qy5pbm5lckhUTUwgPSBgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojZjBmOWZmO21hcmdpbi1ib3R0b206MTBweDtsaW5lLWhlaWdodDoxLjQ7XCI+UGFydCBDOiAke1NUQVRJT05fNF9EQVRBLmNhbGMyUXVlc3Rpb259PC9kaXY+YDtcbiAgICBjb25zdCBncmlkQyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGdyaWRDLmNsYXNzTmFtZSA9ICdvcHRpb25zLWdyaWQnO1xuICAgIFNUQVRJT05fNF9EQVRBLmNhbGMyT3B0aW9ucy5mb3JFYWNoKChvcHQpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnb3B0aW9uLWNhcmQnICsgKHRoaXMuczRDYWxjMiA9PT0gb3B0ID8gJyBzZWxlY3RlZCcgOiAnJyk7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBvcHQ7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgIHRoaXMuczRDYWxjMiA9IG9wdDtcbiAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uNCgpO1xuICAgICAgfSk7XG4gICAgICBncmlkQy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICAgIGJveEMuYXBwZW5kQ2hpbGQoZ3JpZEMpO1xuICAgIHdyYXAuYXBwZW5kQ2hpbGQoYm94Qyk7XG5cbiAgICAvLyBQYXJ0IERcbiAgICBjb25zdCBib3hEID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgYm94RC5jbGFzc05hbWUgPSAnYmx1ZXByaW50LWJveCc7XG4gICAgYm94RC5pbm5lckhUTUwgPSBgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojZjBmOWZmO21hcmdpbi1ib3R0b206MTBweDtsaW5lLWhlaWdodDoxLjQ7XCI+UGFydCBEOiAke1NUQVRJT05fNF9EQVRBLmZyaWN0aW9uUXVlc3Rpb259PC9kaXY+YDtcbiAgICBjb25zdCBsaXN0RCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGxpc3RELnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gICAgbGlzdEQuc3R5bGUuZmxleERpcmVjdGlvbiA9ICdjb2x1bW4nO1xuICAgIGxpc3RELnN0eWxlLmdhcCA9ICc5cHgnO1xuICAgIFNUQVRJT05fNF9EQVRBLmZyaWN0aW9uT3B0aW9ucy5mb3JFYWNoKChvcHQpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bicgKyAodGhpcy5zNEZyaWN0aW9uID09PSBvcHQgPyAnIHNlbGVjdGVkJyA6ICcnKTtcbiAgICAgIGJ0bi5zdHlsZS50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBvcHQ7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgIHRoaXMuczRGcmljdGlvbiA9IG9wdDtcbiAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uNCgpO1xuICAgICAgfSk7XG4gICAgICBsaXN0RC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICAgIGJveEQuYXBwZW5kQ2hpbGQobGlzdEQpO1xuICAgIHdyYXAuYXBwZW5kQ2hpbGQoYm94RCk7XG5cbiAgICB0aGlzLnRlcm1Cb2R5LmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMudGVybUJvZHkuYXBwZW5kQ2hpbGQod3JhcCk7XG4gICAgdGhpcy50ZXJtQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIHRoaXMuYWRkVmVyaWZ5QnV0dG9uKCgpID0+IHtcbiAgICAgIGlmICghdGhpcy5zNFByaW5jaXBsZSB8fCAhdGhpcy5zNENhbGMgfHwgIXRoaXMuczRDYWxjMiB8fCAhdGhpcy5zNEZyaWN0aW9uKSB7XG4gICAgICAgIHRoaXMuc2hvd0lubGluZUluZm8oJ0NvbXBsZXRlIGFsbCA0IHBhcnRzIChBLCBCLCBDLCBhbmQgRCkgYmVmb3JlIHZlcmlmeWluZy4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgY2hlY2tzID0gW1xuICAgICAgICB0aGlzLnM0UHJpbmNpcGxlID09PSBTVEFUSU9OXzRfREFUQS5wcmluY2lwbGVBbnN3ZXIsXG4gICAgICAgIHRoaXMuczRDYWxjID09PSBTVEFUSU9OXzRfREFUQS5jYWxjQW5zd2VyLFxuICAgICAgICB0aGlzLnM0Q2FsYzIgPT09IFNUQVRJT05fNF9EQVRBLmNhbGMyQW5zd2VyLFxuICAgICAgICB0aGlzLnM0RnJpY3Rpb24gPT09IFNUQVRJT05fNF9EQVRBLmZyaWN0aW9uQW5zd2VyLFxuICAgICAgXTtcbiAgICAgIGNvbnN0IGNvcnJlY3RDb3VudCA9IGNoZWNrcy5maWx0ZXIoQm9vbGVhbikubGVuZ3RoO1xuICAgICAgaWYgKGNvcnJlY3RDb3VudCA9PT0gNCkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlU3RhdGlvbihcbiAgICAgICAgICA0LFxuICAgICAgICAgICdMYXcgb2YgQ29uc2VydmF0aW9uIG9mIEVuZXJneSB2ZXJpZmllZCEgVG90YWwgRW5lcmd5ID0gUEUgKyBLRSBzdGF5cyAxMDAgSiAoMzUgSiArIDY1IEogYW5kIDgwIEogKyAyMCBKKSwgYW5kIGZyaWN0aW9uIGNvbnZlcnRzIG1lY2hhbmljYWwgZW5lcmd5IGludG8gdGhlcm1hbCBhbmQgc291bmQgZW5lcmd5XHUyMDE0bmV2ZXIgZGVzdHJveWluZyBpdCEnXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmhhbmRsZVdyb25nQXR0ZW1wdChcbiAgICAgICAgICA0LFxuICAgICAgICAgIGBZb3UgZ290ICR7Y29ycmVjdENvdW50fSBvZiA0IHJpZ2h0ISBIaW50OiBFbmVyZ3kgaXMgTkVWRVIgY3JlYXRlZCBvciBkZXN0cm95ZWQuIENoZWNrIHRoYXQgUEUgKyBLRSA9IDEwMCBKIGluIFBhcnRzIEIgJiBDLCBhbmQgdGhpbmsgYWJvdXQgd2hhdCBlbmVyZ3kgZm9ybSBmcmljdGlvbiBwcm9kdWNlcyBpbiBQYXJ0IEQuYCxcbiAgICAgICAgICBgPHN0cm9uZz5Db25zZXJ2YXRpb24gQW5zd2VyIEd1aWRlOjwvc3Ryb25nPjxicj5QYXJ0IEE6IFBFIGNvbnZlcnRzIHRvIEtFIHdoaWxlIHRvdGFsIGVuZXJneSBzdGF5cyBjb25zdGFudC48YnI+UGFydCBCOiAxMDAgSiBcdTIyMTIgMzUgSiA9IDxzdHJvbmc+NjUgSjwvc3Ryb25nPi48YnI+UGFydCBDOiAxMDAgSiBcdTIyMTIgMjAgSiA9IDxzdHJvbmc+ODAgSjwvc3Ryb25nPi48YnI+UGFydCBEOiBNZWNoYW5pY2FsIGVuZXJneSB0cmFuc2Zvcm1zIGludG8gPHN0cm9uZz50aGVybWFsIChoZWF0KSBhbmQgc291bmQgZW5lcmd5PC9zdHJvbmc+LmBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RhdGlvbjUoKTogdm9pZCB7XG4gICAgY29uc3Qgd3JhcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNvbnN0IGRpciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRpci5jbGFzc05hbWUgPSAnZGlyZWN0aW9uLWNhbGxvdXQnO1xuICAgIGRpci50ZXh0Q29udGVudCA9XG4gICAgICAnRElSRUNUSU9OOiBPcmRlciB0aGUgNCBwb3dlciBwbGFudCBzdGFnZXMgKFNURVAgMSBcdTIxOTIgU1RFUCA0KSwgdGhlbiBhbnN3ZXIgdGhlIDIgRW5lcmd5IFRyYW5zZmVyIHF1ZXN0aW9ucyBiZWxvdyBhbmQgY2xpY2sgUm91dGUgRmFjaWxpdHkgUG93ZXIuJztcbiAgICB3cmFwLmFwcGVuZENoaWxkKGRpcik7XG5cbiAgICAvLyBQYXJ0IEE6IFNlcXVlbmNlIHNsb3RzIDEgLT4gNFxuICAgIGNvbnN0IHNlcUhlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHNlcUhlYWRlci5zdHlsZS5jc3NUZXh0ID0gJ2ZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojNjdlOGY5O21hcmdpbi1ib3R0b206OHB4Oyc7XG4gICAgc2VxSGVhZGVyLnRleHRDb250ZW50ID0gJ1BhcnQgQTogRmFjaWxpdHkgUG93ZXIgVHJhbnNmZXIgQ2hhaW4nO1xuICAgIHdyYXAuYXBwZW5kQ2hpbGQoc2VxSGVhZGVyKTtcblxuICAgIGNvbnN0IHNsb3RzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgc2xvdHMuY2xhc3NOYW1lID0gJ3NlcXVlbmNlLXNsb3RzJztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3Qgbm9kZUlkID0gdGhpcy5zNVNlcXVlbmNlW2ldO1xuICAgICAgY29uc3Qgbm9kZSA9IFNUQVRJT05fNV9OT0RFUy5maW5kKChuKSA9PiBuLmlkID09PSBub2RlSWQpO1xuICAgICAgY29uc3Qgc2xvdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgc2xvdC5jbGFzc05hbWUgPSAnc2VxLXNsb3QnICsgKG5vZGUgPyAnIGZpbGxlZCcgOiAnJyk7XG4gICAgICBzbG90LmlubmVySFRNTCA9IG5vZGVcbiAgICAgICAgPyBgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOiM2N2U4Zjk7Zm9udC1mYW1pbHk6dmFyKC0tZm9udC1tb25vKTtcIj5TVEVQICR7aSArIDF9PC9kaXY+PGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxN3B4O1wiPiR7bm9kZS50aXRsZS5yZXBsYWNlKC9eXFxkK1xcLlxccyovLCAnJyl9PC9kaXY+YFxuICAgICAgICA6IGA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Zm9udC1mYW1pbHk6dmFyKC0tZm9udC1tb25vKTtcIj5TVEVQICR7aSArIDF9PC9kaXY+PGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxNXB4O1wiPlsgRW1wdHkgXTwvZGl2PmA7XG4gICAgICBzbG90cy5hcHBlbmRDaGlsZChzbG90KTtcbiAgICB9XG4gICAgd3JhcC5hcHBlbmRDaGlsZChzbG90cyk7XG5cbiAgICBjb25zdCBncmlkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZ3JpZC5jbGFzc05hbWUgPSAnb3B0aW9ucy1ncmlkJztcbiAgICBncmlkLnN0eWxlLm1hcmdpbkJvdHRvbSA9ICcxNnB4JztcbiAgICBTVEFUSU9OXzVfRElTUExBWV9PUkRFUi5mb3JFYWNoKChub2RlSWQpID0+IHtcbiAgICAgIGNvbnN0IG5vZGUgPSBTVEFUSU9OXzVfTk9ERVMuZmluZCgobikgPT4gbi5pZCA9PT0gbm9kZUlkKSE7XG4gICAgICBjb25zdCBhbHJlYWR5UGlja2VkID0gdGhpcy5zNVNlcXVlbmNlLmluY2x1ZGVzKG5vZGVJZCk7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ29wdGlvbi1jYXJkJyArIChhbHJlYWR5UGlja2VkID8gJyBzZWxlY3RlZCcgOiAnJyk7XG4gICAgICBidG4uZGlzYWJsZWQgPSBhbHJlYWR5UGlja2VkO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjE4cHg7XCI+JHtub2RlLnRpdGxlLnJlcGxhY2UoL15cXGQrXFwuXFxzKi8sICcnKX08L2Rpdj48ZGl2IHN0eWxlPVwiZm9udC1zaXplOjE0cHg7Zm9udC13ZWlnaHQ6NDAwO2NvbG9yOiNjYmUyZjI7bWFyZ2luLXRvcDo1cHg7bGluZS1oZWlnaHQ6MS4zO1wiPiR7bm9kZS5yb2xlfTwvZGl2PmA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmIChhbHJlYWR5UGlja2VkKSByZXR1cm47XG4gICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgIHRoaXMuczVTZXF1ZW5jZS5wdXNoKG5vZGVJZCk7XG4gICAgICAgIHRoaXMucmVuZGVyU3RhdGlvbjUoKTtcbiAgICAgIH0pO1xuICAgICAgZ3JpZC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICAgIHdyYXAuYXBwZW5kQ2hpbGQoZ3JpZCk7XG5cbiAgICAvLyBQYXJ0cyBCICYgQzogVGhlcm1hbCAmIFJhZGlhbnQgRW5lcmd5IFRyYW5zZmVyIFF1ZXN0aW9uc1xuICAgIFNUQVRJT05fNV9UUkFOU0ZFUl9RVUVTVElPTlMuZm9yRWFjaCgocSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGJveC5jbGFzc05hbWUgPSAnYmx1ZXByaW50LWJveCc7XG4gICAgICBjb25zdCBwYXJ0TGFiZWwgPSBpZHggPT09IDAgPyAnUGFydCBCJyA6ICdQYXJ0IEMnO1xuICAgICAgYm94LmlubmVySFRNTCA9IGA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjE4cHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiNmMGY5ZmY7bWFyZ2luLWJvdHRvbToxMHB4O2xpbmUtaGVpZ2h0OjEuNDtcIj4ke3BhcnRMYWJlbH06ICR7cS5wcm9tcHR9PC9kaXY+YDtcbiAgICAgIGNvbnN0IGdyb3VwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBncm91cC5jbGFzc05hbWUgPSAnY2hvaWNlLWdyb3VwJztcbiAgICAgIHEub3B0aW9ucy5mb3JFYWNoKChvcHQpID0+IHtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bicgKyAodGhpcy5zNUNob2ljZXNbcS5pZF0gPT09IG9wdCA/ICcgc2VsZWN0ZWQnIDogJycpO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSBvcHQ7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3BsYXlDbGljaycpO1xuICAgICAgICAgIHRoaXMuczVDaG9pY2VzW3EuaWRdID0gb3B0O1xuICAgICAgICAgIHRoaXMucmVuZGVyU3RhdGlvbjUoKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGdyb3VwLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9KTtcbiAgICAgIGJveC5hcHBlbmRDaGlsZChncm91cCk7XG4gICAgICB3cmFwLmFwcGVuZENoaWxkKGJveCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRlcm1Cb2R5LmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMudGVybUJvZHkuYXBwZW5kQ2hpbGQod3JhcCk7XG5cbiAgICB0aGlzLnRlcm1BY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IHJlc2V0QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgcmVzZXRCdG4udHlwZSA9ICdidXR0b24nO1xuICAgIHJlc2V0QnRuLmNsYXNzTmFtZSA9ICdhY3Rpb24tYnRuIHNlY29uZGFyeSc7XG4gICAgcmVzZXRCdG4udGV4dENvbnRlbnQgPSAnXHUyMUJBIFJlc2V0IE9yZGVyJztcbiAgICByZXNldEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICB0aGlzLnM1U2VxdWVuY2UgPSBbXTtcbiAgICAgIHRoaXMucmVuZGVyU3RhdGlvbjUoKTtcbiAgICB9KTtcbiAgICB0aGlzLnRlcm1BY3Rpb25zLmFwcGVuZENoaWxkKHJlc2V0QnRuKTtcblxuICAgIHRoaXMuYWRkVmVyaWZ5QnV0dG9uKCgpID0+IHtcbiAgICAgIGNvbnN0IHVuYW5zd2VyZWRRID0gU1RBVElPTl81X1RSQU5TRkVSX1FVRVNUSU9OUy5zb21lKChxKSA9PiAhdGhpcy5zNUNob2ljZXNbcS5pZF0pO1xuICAgICAgaWYgKHRoaXMuczVTZXF1ZW5jZS5sZW5ndGggPCA0IHx8IHVuYW5zd2VyZWRRKSB7XG4gICAgICAgIHRoaXMuc2hvd0lubGluZUluZm8oJ1NlbGVjdCBhbGwgNCBwb3dlciBwbGFudCBzdGFnZXMgQU5EIGFuc3dlciBib3RoIFBhcnQgQiBhbmQgUGFydCBDIGJlZm9yZSByb3V0aW5nIHBvd2VyLicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzZXFSaWdodCA9IFNUQVRJT05fNV9DT1JSRUNUX09SREVSLmV2ZXJ5KChpZCwgaWR4KSA9PiB0aGlzLnM1U2VxdWVuY2VbaWR4XSA9PT0gaWQpO1xuICAgICAgY29uc3QgcVJpZ2h0Q291bnQgPSBTVEFUSU9OXzVfVFJBTlNGRVJfUVVFU1RJT05TLmZpbHRlcigocSkgPT4gdGhpcy5zNUNob2ljZXNbcS5pZF0gPT09IHEuYW5zd2VyKS5sZW5ndGg7XG4gICAgICBjb25zdCB0b3RhbFJpZ2h0ID0gKHNlcVJpZ2h0ID8gMSA6IDApICsgcVJpZ2h0Q291bnQ7XG5cbiAgICAgIGlmIChzZXFSaWdodCAmJiBxUmlnaHRDb3VudCA9PT0gU1RBVElPTl81X1RSQU5TRkVSX1FVRVNUSU9OUy5sZW5ndGgpIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZVN0YXRpb24oXG4gICAgICAgICAgNSxcbiAgICAgICAgICAnUE9XRVIgQ0hBSU4gUk9VVEVEISBTdGVhbSBUdXJiaW5lIFx1MjE5MiBHZW5lcmF0b3IgXHUyMTkyIFRyYW5zZm9ybWVyIFx1MjE5MiBGYWNpbGl0eSBHcmlkLCBwbHVzIENvbmR1Y3Rpb24gKGRpcmVjdCBjb250YWN0KSBhbmQgUmFkaWF0aW9uICh3YXZlcyB0aHJvdWdoIGVtcHR5IHNwYWNlKSEnXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAoIXNlcVJpZ2h0KSB7XG4gICAgICAgICAgdGhpcy5zNVNlcXVlbmNlID0gW107XG4gICAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uNSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuaGFuZGxlV3JvbmdBdHRlbXB0KFxuICAgICAgICAgIDUsXG4gICAgICAgICAgYFlvdSBnb3QgJHt0b3RhbFJpZ2h0fSBvZiAzIHNlY3Rpb25zIHJpZ2h0ISBIaW50OiAkeyFzZXFSaWdodCA/ICdTdGFydCB0aGUgY2hhaW4gd2hlcmUgcHJlc3N1cml6ZWQgc3RlYW0gZmlyc3Qgc3BpbnMgYmxhZGVzLCBhbmQgZW5kIGF0IHRoZSBsYWIgZ3JpZC4gJyA6ICcnfVRoaW5rIGFib3V0IGRpcmVjdCBjb250YWN0IHZzLiB3YXZlcyB0cmF2ZWxpbmcgdGhyb3VnaCBlbXB0eSBzcGFjZSFgLFxuICAgICAgICAgIGA8c3Ryb25nPkVuZXJneSBUcmFuc2ZlciBBbnN3ZXIgR3VpZGU6PC9zdHJvbmc+PGJyPlBhcnQgQSBPcmRlcjogPHN0cm9uZz5TdGVhbSBUdXJiaW5lIFx1MjE5MiBHZW5lcmF0b3IgXHUyMTkyIFRyYW5zZm9ybWVyIFx1MjE5MiBGYWNpbGl0eSBHcmlkPC9zdHJvbmc+Ljxicj5QYXJ0IEI6IDxzdHJvbmc+Q29uZHVjdGlvbiAoZGlyZWN0IGNvbnRhY3QpPC9zdHJvbmc+Ljxicj5QYXJ0IEM6IDxzdHJvbmc+UmFkaWF0aW9uPC9zdHJvbmc+IChlbGVjdHJvbWFnbmV0aWMgd2F2ZXMgdGhyb3VnaCBlbXB0eSBzcGFjZSkuYFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0sICdWZXJpZnkgJiBVbmxvY2sgQ29kZScpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTdGF0aW9uNigpOiB2b2lkIHtcbiAgICBjb25zdCB3cmFwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY29uc3QgZGlyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZGlyLmNsYXNzTmFtZSA9ICdkaXJlY3Rpb24tY2FsbG91dCc7XG4gICAgZGlyLnRleHRDb250ZW50ID0gYERJUkVDVElPTjogQ29tcGxldGUgYWxsICR7U1RBVElPTl82X01JTklfUVVJWi5sZW5ndGh9IG1pbmktcXVpeiBxdWVzdGlvbnMgb24gdGhlcm1hbCBlbmVyZ3kgdHJhbnNmZXJzIChjb25kdWN0aW9uLCBjb252ZWN0aW9uLCByYWRpYXRpb24pIGFuZCBlbmVyZ3kgdHJhbnNmb3JtYXRpb25zLCB0aGVuIGNsaWNrIEFjdGl2YXRlIE1hc3RlciBQb3dlciBDb3JlIWA7XG4gICAgd3JhcC5hcHBlbmRDaGlsZChkaXIpO1xuXG4gICAgU1RBVElPTl82X01JTklfUVVJWi5mb3JFYWNoKChxLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgYm94LmNsYXNzTmFtZSA9ICdibHVlcHJpbnQtYm94JztcbiAgICAgIGJveC5pbm5lckhUTUwgPSBgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojZjBmOWZmO21hcmdpbi1ib3R0b206MTBweDtsaW5lLWhlaWdodDoxLjQ7XCI+UXVlc3Rpb24gJHtpZHggKyAxfTogJHtxLnByb21wdH08L2Rpdj5gO1xuICAgICAgY29uc3QgZ3JvdXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGdyb3VwLmNsYXNzTmFtZSA9ICdjaG9pY2UtZ3JvdXAnO1xuICAgICAgcS5vcHRpb25zLmZvckVhY2goKG9wdCkgPT4ge1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdjaG9pY2UtYnRuJyArICh0aGlzLnM2Q2hvaWNlc1txLmlkXSA9PT0gb3B0ID8gJyBzZWxlY3RlZCcgOiAnJyk7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IG9wdDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZW1pdCgncGxheUNsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zNkNob2ljZXNbcS5pZF0gPSBvcHQ7XG4gICAgICAgICAgdGhpcy5yZW5kZXJTdGF0aW9uNigpO1xuICAgICAgICB9KTtcbiAgICAgICAgZ3JvdXAuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgIH0pO1xuICAgICAgYm94LmFwcGVuZENoaWxkKGdyb3VwKTtcbiAgICAgIHdyYXAuYXBwZW5kQ2hpbGQoYm94KTtcbiAgICB9KTtcblxuICAgIHRoaXMudGVybUJvZHkuaW5uZXJIVE1MID0gJyc7XG4gICAgdGhpcy50ZXJtQm9keS5hcHBlbmRDaGlsZCh3cmFwKTtcbiAgICB0aGlzLnRlcm1BY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuXG4gICAgdGhpcy5hZGRWZXJpZnlCdXR0b24oKCkgPT4ge1xuICAgICAgY29uc3QgdW5hbnN3ZXJlZCA9IFNUQVRJT05fNl9NSU5JX1FVSVouc29tZSgocSkgPT4gIXRoaXMuczZDaG9pY2VzW3EuaWRdKTtcbiAgICAgIGlmICh1bmFuc3dlcmVkKSB7XG4gICAgICAgIHRoaXMuc2hvd0lubGluZUluZm8oYEFuc3dlciBhbGwgJHtTVEFUSU9OXzZfTUlOSV9RVUlaLmxlbmd0aH0gbWluaS1xdWl6IHF1ZXN0aW9ucyBmaXJzdC5gKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgd3JvbmdRcyA9IFNUQVRJT05fNl9NSU5JX1FVSVouZmlsdGVyKChxKSA9PiB0aGlzLnM2Q2hvaWNlc1txLmlkXSAhPT0gcS5hbnN3ZXIpO1xuICAgICAgY29uc3QgY29ycmVjdENvdW50ID0gU1RBVElPTl82X01JTklfUVVJWi5sZW5ndGggLSB3cm9uZ1FzLmxlbmd0aDtcbiAgICAgIGlmICh3cm9uZ1FzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlU3RhdGlvbihcbiAgICAgICAgICA2LFxuICAgICAgICAgICdNQVNURVIgQ09SRSBJR05JVEVEISBZb3UgbmFpbGVkIGNvbmR1Y3Rpb24gKGRpcmVjdCBjb250YWN0KSwgY29udmVjdGlvbiAoY2lyY3VsYXRpbmcgZmx1aWRzKSwgcmFkaWF0aW9uIChlbGVjdHJvbWFnbmV0aWMgd2F2ZXMpLCBhbmQgaHlkcm9lbGVjdHJpYyBlbmVyZ3kgdHJhbnNmb3JtYXRpb25zISdcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHJldmVhbFRleHQgPSB3cm9uZ1FzLm1hcCgocSkgPT4gcS5leHBsYW5hdGlvbikuam9pbignPGJyPicpO1xuICAgICAgICB0aGlzLmhhbmRsZVdyb25nQXR0ZW1wdChcbiAgICAgICAgICA2LFxuICAgICAgICAgIGBZb3UgZ290ICR7Y29ycmVjdENvdW50fSBvZiAke1NUQVRJT05fNl9NSU5JX1FVSVoubGVuZ3RofSByaWdodCEgSGludDogQ29uZHVjdGlvbiA9IGRpcmVjdCB0b3VjaCwgQ29udmVjdGlvbiA9IHJpc2luZy9zaW5raW5nIGZsdWlkIGN1cnJlbnRzLCBSYWRpYXRpb24gPSB3YXZlcyBhY3Jvc3Mgc3BhY2UuIENoZWNrIFx1RDgzRFx1RENENiBWb2NhYiBpZiBuZWVkZWQhYCxcbiAgICAgICAgICBgPHN0cm9uZz5UaGVybWFsICZhbXA7IFRyYW5zZm9ybWF0aW9uIEFuc3dlciBHdWlkZTo8L3N0cm9uZz48YnI+JHtyZXZlYWxUZXh0fWBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9LCAnXHUyNkExIEFjdGl2YXRlIE1hc3RlciBQb3dlciBDb3JlJyk7XG4gIH1cblxuICBwcml2YXRlIGFkZFZlcmlmeUJ1dHRvbihvbkNsaWNrOiAoKSA9PiB2b2lkLCBsYWJlbCA9ICdWZXJpZnkgJiBVbmxvY2sgQ29kZScpOiB2b2lkIHtcbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgIGJ0bi5pZCA9ICdidG4tdmVyaWZ5JztcbiAgICBidG4uY2xhc3NOYW1lID0gJ2FjdGlvbi1idG4gdmVyaWZ5JztcbiAgICBidG4udGV4dENvbnRlbnQgPSBsYWJlbDtcbiAgICBidG4uZGlzYWJsZWQgPSB0aGlzLmxvY2tvdXRSZW1haW5pbmcgPiAwO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmxvY2tvdXRSZW1haW5pbmcgPiAwKSByZXR1cm47XG4gICAgICB0aGlzLmVtaXQoJ3BsYXlDbGljaycpO1xuICAgICAgb25DbGljaygpO1xuICAgIH0pO1xuICAgIHRoaXMudGVybUFjdGlvbnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0lubGluZUluZm8obXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRlcm1GZWVkYmFjay5jbGFzc05hbWUgPSAnZmVlZGJhY2stYm94IHZpc2libGUgd2Fybic7XG4gICAgdGhpcy50ZXJtRmVlZGJhY2suaW5uZXJIVE1MID0gYDxzdHJvbmc+SW5jb21wbGV0ZSBFbnRyeTo8L3N0cm9uZz4gJHttc2d9YDtcbiAgICB0aGlzLnRlcm1GZWVkYmFjay5zY3JvbGxJbnRvVmlldyh7IGJlaGF2aW9yOiAnc21vb3RoJywgYmxvY2s6ICduZWFyZXN0JyB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBFbmZvcmNlcyBhdCBsZWFzdCAyIHdyb25nIGF0dGVtcHRzIGJlZm9yZSByZXZlYWxpbmcgYW5zd2Vycy9leHBsYW5hdGlvbnM6XG4gICAqIC0gQXR0ZW1wdCAxOiBFbmNvdXJhZ2luZyBudWRnZS9oaW50IFdJVEhPVVQgZ2l2aW5nIGF3YXkgdGhlIGNvcnJlY3QgYW5zd2VyLlxuICAgKiAtIEF0dGVtcHQgMis6IFJldmVhbHMgdGhlIGZ1bGwgZWR1Y2F0aW9uYWwgZXhwbGFuYXRpb24vYW5zd2VyIGd1aWRlIHNvIHN0dWRlbnRzIGNhbiBsZWFybiBhbmQgcHJvY2VlZC5cbiAgICovXG4gIHByaXZhdGUgaGFuZGxlV3JvbmdBdHRlbXB0KHN0YXRpb25JZDogbnVtYmVyLCBmaXJzdEF0dGVtcHRIaW50OiBzdHJpbmcsIHJldmVhbEFuc3dlckh0bWw6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGF0dGVtcHRzID0gKHRoaXMuc3RhdGlvbldyb25nQXR0ZW1wdHNbc3RhdGlvbklkXSA/PyAwKSArIDE7XG4gICAgdGhpcy5zdGF0aW9uV3JvbmdBdHRlbXB0c1tzdGF0aW9uSWRdID0gYXR0ZW1wdHM7XG5cbiAgICBjb25zdCBsb2Nrb3V0U2VjID0gYXR0ZW1wdHMgPT09IDEgPyAyLjUgOiA0O1xuICAgIHRoaXMubG9ja291dFRvdGFsID0gbG9ja291dFNlYztcbiAgICB0aGlzLmxvY2tvdXRSZW1haW5pbmcgPSBsb2Nrb3V0U2VjO1xuICAgIGNvbnN0IHZlcmlmeUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdmVyaWZ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgIGlmICh2ZXJpZnlCdG4pIHZlcmlmeUJ0bi5kaXNhYmxlZCA9IHRydWU7XG5cbiAgICBpZiAoYXR0ZW1wdHMgPCAyKSB7XG4gICAgICB0aGlzLnRlcm1GZWVkYmFjay5jbGFzc05hbWUgPSAnZmVlZGJhY2stYm94IHZpc2libGUgd2Fybic7XG4gICAgICB0aGlzLnRlcm1GZWVkYmFjay5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTlweDtcIj48c3Ryb25nPlx1MjZBMCBOT1QgUVVJVEUhIFRSWSBBR0FJTiBcdTIwMTQgMSBBVFRFTVBUIExFRlQgQkVGT1JFIEFOU1dFUiBHVUlERSAoPHNwYW4gaWQ9XCJsb2Nrb3V0LXNlYy1sYWJlbFwiPiR7TWF0aC5jZWlsKGxvY2tvdXRTZWMpfXM8L3NwYW4+KTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLXRvcDo2cHg7XCI+JHtmaXJzdEF0dGVtcHRIaW50fTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibG9ja291dC1iYXItdHJhY2tcIj48ZGl2IGlkPVwibG9ja291dC1iYXItZmlsbFwiIGNsYXNzPVwibG9ja291dC1iYXItZmlsbFwiPjwvZGl2PjwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50ZXJtRmVlZGJhY2suY2xhc3NOYW1lID0gJ2ZlZWRiYWNrLWJveCB2aXNpYmxlIGVycm9yJztcbiAgICAgIHRoaXMudGVybUZlZWRiYWNrLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxOXB4O1wiPjxzdHJvbmc+XHVEODNEXHVERDJDIFNZU1RFTSBCQUNLVVAgR1VJREUgVU5MT0NLRUQgKEF0dGVtcHQgJHthdHRlbXB0c30gXHUyMDIyIDxzcGFuIGlkPVwibG9ja291dC1zZWMtbGFiZWxcIj4ke01hdGguY2VpbChsb2Nrb3V0U2VjKX1zPC9zcGFuPik8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cIm1hcmdpbi10b3A6NnB4O1wiPiR7cmV2ZWFsQW5zd2VySHRtbH08L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cIm1hcmdpbi10b3A6OHB4O2ZvbnQtc2l6ZToxNXB4O2NvbG9yOiNmZGU2OGE7XCI+U2VsZWN0IHRoZSB2ZXJpZmllZCBhbnN3ZXJzIGFib3ZlIGFuZCBjbGljayBWZXJpZnkgdG8gZW5lcmdpemUgdGhpcyBzdGF0aW9uITwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibG9ja291dC1iYXItdHJhY2tcIj48ZGl2IGlkPVwibG9ja291dC1iYXItZmlsbFwiIGNsYXNzPVwibG9ja291dC1iYXItZmlsbFwiPjwvZGl2PjwvZGl2PlxuICAgICAgYDtcbiAgICB9XG4gICAgdGhpcy50ZXJtRmVlZGJhY2suc2Nyb2xsSW50b1ZpZXcoeyBiZWhhdmlvcjogJ3Ntb290aCcsIGJsb2NrOiAnbmVhcmVzdCcgfSk7XG4gICAgdGhpcy5lbWl0KCd3cm9uZ0F0dGVtcHQnLCBzdGF0aW9uSWQpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXVuY2hDb25mZXR0aUJ1cnN0KCk6IHZvaWQge1xuICAgIGNvbnN0IGNvbG9ycyA9IFsnIzM0ZDM5OScsICcjMjJkM2VlJywgJyNmZGUwNDcnLCAnI2ZiNzE4NScsICcjYTc4YmZhJywgJyMzOGJkZjgnLCAnI2ZmZmZmZiddO1xuICAgIGNvbnN0IGN4ID0gd2luZG93LmlubmVyV2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSB3aW5kb3cuaW5uZXJIZWlnaHQgKiAwLjQyO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0MjsgaSsrKSB7XG4gICAgICBjb25zdCBwaWVjZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcGllY2UuY2xhc3NOYW1lID0gJ2NvbmZldHRpLXBpZWNlJztcbiAgICAgIGNvbnN0IGFuZ2xlID0gKE1hdGguUEkgKiAyICogaSkgLyA0MiArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMzU7XG4gICAgICBjb25zdCBkaXN0ID0gMTIwICsgTWF0aC5yYW5kb20oKSAqIDI4MDtcbiAgICAgIGNvbnN0IGR4ID0gTWF0aC5jb3MoYW5nbGUpICogZGlzdDtcbiAgICAgIGNvbnN0IGR5ID0gTWF0aC5zaW4oYW5nbGUpICogZGlzdCArIDExMDtcbiAgICAgIGNvbnN0IHJvdCA9IChNYXRoLnJhbmRvbSgpID4gMC41ID8gMSA6IC0xKSAqICgyNDAgKyBNYXRoLnJhbmRvbSgpICogNDgwKTtcbiAgICAgIGNvbnN0IGR1ciA9IDAuOSArIE1hdGgucmFuZG9tKCkgKiAwLjc7XG4gICAgICBjb25zdCBzaXplID0gNyArIE1hdGgucmFuZG9tKCkgKiA4O1xuXG4gICAgICBwaWVjZS5zdHlsZS5sZWZ0ID0gYCR7Y3h9cHhgO1xuICAgICAgcGllY2Uuc3R5bGUudG9wID0gYCR7Y3l9cHhgO1xuICAgICAgcGllY2Uuc3R5bGUud2lkdGggPSBgJHtzaXplfXB4YDtcbiAgICAgIHBpZWNlLnN0eWxlLmhlaWdodCA9IGAke2kgJSAzID09PSAwID8gc2l6ZSAqIDAuNTUgOiBzaXplfXB4YDtcbiAgICAgIHBpZWNlLnN0eWxlLmJvcmRlclJhZGl1cyA9IGkgJSA0ID09PSAwID8gJzUwJScgOiAnMnB4JztcbiAgICAgIHBpZWNlLnN0eWxlLmJhY2tncm91bmQgPSBjb2xvcnNbaSAlIGNvbG9ycy5sZW5ndGhdO1xuICAgICAgcGllY2Uuc3R5bGUuYm94U2hhZG93ID0gYDAgMCA4cHggJHtjb2xvcnNbaSAlIGNvbG9ycy5sZW5ndGhdfWA7XG4gICAgICBwaWVjZS5zdHlsZS5zZXRQcm9wZXJ0eSgnLS1keCcsIGAke2R4LnRvRml4ZWQoMSl9cHhgKTtcbiAgICAgIHBpZWNlLnN0eWxlLnNldFByb3BlcnR5KCctLWR5JywgYCR7ZHkudG9GaXhlZCgxKX1weGApO1xuICAgICAgcGllY2Uuc3R5bGUuc2V0UHJvcGVydHkoJy0tcm90JywgYCR7cm90LnRvRml4ZWQoMCl9ZGVnYCk7XG4gICAgICBwaWVjZS5zdHlsZS5zZXRQcm9wZXJ0eSgnLS1kdXInLCBgJHtkdXIudG9GaXhlZCgyKX1zYCk7XG5cbiAgICAgIHRoaXMuY29uZmV0dGlMYXllci5hcHBlbmRDaGlsZChwaWVjZSk7XG4gICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBwaWVjZS5yZW1vdmUoKSwgZHVyICogMTAwMCArIDgwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlU3RhdGlvbihzdGF0aW9uSWQ6IG51bWJlciwgZXhwbGFuYXRpb246IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IFNUQVRJT05TLmZpbmQoKHMpID0+IHMuaWQgPT09IHN0YXRpb25JZCkhO1xuICAgIGNvbnN0IGNhbGxvdXQgPSBDRUxFQlJBVElPTl9DQUxMT1VUU1soc3RhdGlvbklkIC0gMSkgJSBDRUxFQlJBVElPTl9DQUxMT1VUUy5sZW5ndGhdO1xuICAgIGRlbGV0ZSB0aGlzLnN0YXRpb25Xcm9uZ0F0dGVtcHRzW3N0YXRpb25JZF07XG5cbiAgICAvLyBUcmlnZ2VyIGJyaWdodCBuZW9uIHN1cmdlIHB1bHNlICsgY29uZmV0dGkgYnVyc3QhXG4gICAgdGhpcy50ZXJtaW5hbENhcmQ/LmNsYXNzTGlzdC5yZW1vdmUoJ2NlbGVicmF0ZS1zdXJnZScpO1xuICAgIHZvaWQgdGhpcy50ZXJtaW5hbENhcmQ/Lm9mZnNldFdpZHRoO1xuICAgIHRoaXMudGVybWluYWxDYXJkPy5jbGFzc0xpc3QuYWRkKCdjZWxlYnJhdGUtc3VyZ2UnKTtcbiAgICB0aGlzLmxhdW5jaENvbmZldHRpQnVyc3QoKTtcblxuICAgIHRoaXMudGVybUZlZWRiYWNrLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1ib3ggdmlzaWJsZSBzdWNjZXNzJztcbiAgICB0aGlzLnRlcm1GZWVkYmFjay5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY2VsZWJyYXRpb24tYmFubmVyXCI+JHtjYWxsb3V0fTwvZGl2PlxuICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToyMHB4O1wiPjxzdHJvbmc+XHUyNzEzIFNUQVRJT04gJHtzdGF0aW9uSWR9IFZFUklGSUVEIFx1MjAxNCBDT0RFIFVOTE9DS0VEOiBbICR7Y2ZnLmNvZGVDaGFyfSBdPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLXRvcDo2cHg7XCI+JHtleHBsYW5hdGlvbn08L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMudGVybUFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBjb25zdCBjb250QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgY29udEJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgY29udEJ0bi5jbGFzc05hbWUgPSAnYWN0aW9uLWJ0biB2ZXJpZnknO1xuICAgIGNvbnRCdG4udGV4dENvbnRlbnQgPVxuICAgICAgc3RhdGlvbklkIDwgU1RBVElPTlMubGVuZ3RoID8gYFByb2NlZWQgdG8gU3RhdGlvbiAke3N0YXRpb25JZCArIDF9IFx1MjE5MmAgOiAnQWN0aXZhdGUgTWFzdGVyIFBvd2VyIENvcmUgXHUyNkExJztcbiAgICBjb250QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbWl0KCdwbGF5Q2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VUZXJtaW5hbCgpO1xuICAgIH0pO1xuICAgIHRoaXMudGVybUFjdGlvbnMuYXBwZW5kQ2hpbGQoY29udEJ0bik7XG4gICAgdGhpcy50ZXJtRmVlZGJhY2suc2Nyb2xsSW50b1ZpZXcoeyBiZWhhdmlvcjogJ3Ntb290aCcsIGJsb2NrOiAnbmVhcmVzdCcgfSk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRpb25Tb2x2ZWQnLCBzdGF0aW9uSWQpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRTY3JlZW4oc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3Qgd29uID0gc3RhdGUuc2NyZWVuID09PSAndmljdG9yeSc7XG4gICAgdGhpcy5lbmRCYWRnZS50ZXh0Q29udGVudCA9IHdvbiA/ICdHUklEIFJFU1RPUkVEIFx1MjAyMiBWQSBTT0wgUFMuNUFcdTIwMTNDIE1BU1RFUkVEJyA6ICdMT0NLRE9XTiBUSU1FUiBFWFBJUkVEJztcbiAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gd29uID8gJ0ZBQ0lMSVRZIFBPV0VSIFJFU1RPUkVEIScgOiAnUE9XRVIgR1JJRCBPRkZMSU5FJztcbiAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPSB3b25cbiAgICAgID8gYEluY3JlZGlibGUgc2NpZW50aWZpYyB0ZWFtd29yayEgQm90aCByZXNlYXJjaGVycyBtYXN0ZXJlZCBraW5ldGljICYgcG90ZW50aWFsIGVuZXJneSwgY2FsY3VsYXRpb25zLCB0cmFuc2Zvcm1hdGlvbnMsIGNvbnNlcnZhdGlvbiwgYW5kIHRoZXJtYWwgdHJhbnNmZXJzIGFjcm9zcyBhbGwgJHtTVEFUSU9OUy5sZW5ndGh9IHN0YXRpb25zIHRvIGJyaW5nIHRoZSBFbmVyZ3kgUmVzZWFyY2ggQ2VudGVyIGJhY2sgb25saW5lLmBcbiAgICAgIDogYFRpbWUgcmFuIG91dCBiZWZvcmUgYWxsICR7U1RBVElPTlMubGVuZ3RofSBzY2llbmNlIHN0YXRpb25zIHdlcmUgcmVzdG9yZWQuIFJldmlldyB5b3VyIGVuZXJneSBwcmluY2lwbGVzIGFuZCB0cnkgYWdhaW4hYDtcblxuICAgIGNvbnN0IHNlY3MgPSBNYXRoLm1heCgwLCBNYXRoLmNlaWwoc3RhdGUudGltZVJlbWFpbmluZ1NlYykpO1xuICAgIGNvbnN0IG1tID0gU3RyaW5nKE1hdGguZmxvb3Ioc2VjcyAvIDYwKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICBjb25zdCBzcyA9IFN0cmluZyhzZWNzICUgNjApLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgdGhpcy5zdGF0VGltZS50ZXh0Q29udGVudCA9IGAke21tfToke3NzfWA7XG5cbiAgICBjb25zdCBhY2MgPVxuICAgICAgc3RhdGUudG90YWxBdHRlbXB0cyA+IDAgPyBNYXRoLnJvdW5kKChzdGF0ZS5jb3JyZWN0QXR0ZW1wdHMgLyBzdGF0ZS50b3RhbEF0dGVtcHRzKSAqIDEwMCkgOiAxMDA7XG4gICAgdGhpcy5zdGF0QWNjdXJhY3kudGV4dENvbnRlbnQgPSBgJHthY2N9JWA7XG4gICAgdGhpcy5zdGF0Q29kZS50ZXh0Q29udGVudCA9IFNUQVRJT05TLm1hcCgocykgPT5cbiAgICAgIHN0YXRlLnNvbHZlZFN0YXRpb25zLmluY2x1ZGVzKHMuaWQpID8gcy5jb2RlQ2hhciA6ICc/J1xuICAgICkuam9pbignLScpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBVUEsT0FBQyxXQUFXO0FBRVY7QUFTQSxZQUFJQSxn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VUFBTSxLQUFLLElBQUksYUFBYTtBQUM1QixVQUFNLFdBQVcsSUFBSSxTQUFTO0FBQzlCLGFBQVMsYUFBYSxPQUFPLEVBQUU7QUFFL0IsT0FBRyxHQUFHLGdCQUFnQixNQUFNLFNBQVMsYUFBYSxDQUFDO0FBQ25ELE9BQUcsR0FBRyxrQkFBa0IsTUFBTSxTQUFTLGFBQWEsQ0FBQztBQUNyRCxPQUFHLEdBQUcsaUJBQWlCLE1BQU0sU0FBUyxpQkFBaUIsQ0FBQztBQUN4RCxPQUFHLEdBQUcsaUJBQWlCLENBQUMsT0FBTyxTQUFTLGdCQUFnQixFQUFFLENBQUM7QUFDM0QsT0FBRyxHQUFHLGdCQUFnQixNQUFNLFNBQVMsZUFBZSxDQUFDO0FBQ3JELE9BQUcsR0FBRyxhQUFhLE1BQU0sTUFBTSxLQUFLLE9BQU8sQ0FBQztBQUM1QyxPQUFHLEdBQUcsaUJBQWlCLE1BQU0sTUFBTSxjQUFjLENBQUM7QUFDbEQsT0FBRyxHQUFHLGNBQWMsTUFBTTtBQUN4QixZQUFNLFFBQVEsTUFBTSxXQUFXO0FBQy9CLFNBQUcsY0FBYyxLQUFLO0FBQUEsSUFDeEIsQ0FBQztBQUVELFVBQU0sT0FBTyxJQUFJLGVBQUFBLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxXQUFXO0FBQUEsUUFDVCxVQUFVLENBQUMsTUFBTTtBQUNmLHlDQUErQixDQUFDO0FBQ2hDLFlBQUUsUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNwRCxjQUFFLGVBQWU7QUFBQSxVQUNuQixDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0Y7QUFBQSxNQUNBLE9BQU8sQ0FBQyxRQUFRO0FBQUEsSUFDbEIsQ0FBQztBQUdELFNBQUs7QUFBQSxFQUNQO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJIb3dsZXJHbG9iYWwiLCAiSG93bGVyIiwgImUiLCAiaSIsICJIb3dsIiwgIlNvdW5kIiwgIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
