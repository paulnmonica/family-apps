// 연자매 가족 앱 서비스 워커 (예전 필사 달력 자리라서 폴더 이름은 pilsa 그대로)
// 앱 파일을 고친 뒤에는 VERSION 숫자를 올려 주세요. 그래야 휴대폰에 새 버전이 들어가요.
const APP = 'pilsa';
const VERSION = 'v12';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './pilsa.html', './sentences.js', './reading.html', './allowance.html',
  '../shared/common.css', '../shared/common.js',
  './icons/icon-192.png', './icons/icon-512.png',
];
importScripts('../shared/sw-core.js');
