(function () {
  var DB_NAME = 'hrone-perf-appeal-files';
  var STORE_NAME = 'attachments';

  function fileKey(empId, period, index) {
    return empId + ':' + period + ':' + index;
  }

  function openDatabase() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('Attachment storage is unavailable'));
        return;
      }
      var request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = function () {
        request.result.createObjectStore(STORE_NAME);
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error); };
    });
  }

  function save(empId, period, files) {
    return openDatabase().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(STORE_NAME, 'readwrite');
        var store = transaction.objectStore(STORE_NAME);
        for (var i = 0; i < 5; i++) store.delete(fileKey(empId, period, i));
        files.forEach(function (file, index) {
          store.put(file, fileKey(empId, period, index));
        });
        transaction.oncomplete = function () { db.close(); resolve(); };
        transaction.onerror = function () { db.close(); reject(transaction.error); };
        transaction.onabort = function () { db.close(); reject(transaction.error); };
      });
    });
  }

  function get(empId, period, index) {
    return openDatabase().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(STORE_NAME, 'readonly');
        var request = transaction.objectStore(STORE_NAME).get(fileKey(empId, period, index));
        transaction.oncomplete = function () { db.close(); resolve(request.result || null); };
        transaction.onerror = function () { db.close(); reject(transaction.error); };
        transaction.onabort = function () { db.close(); reject(transaction.error); };
      });
    });
  }

  window.HRONE_APPEAL_FILES = { save: save, get: get };
})();
