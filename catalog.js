window.STA_CATALOG = [
  {
    "key": "VIDEO_ID_1",
    "title": "Kyoto after midnight",
    "id": ""
  },
  {
    "key": "VIDEO_ID_2",
    "title": "Santorini in one sunset",
    "id": ""
  },
  {
    "key": "VIDEO_ID_3",
    "title": "Marrakech market maze",
    "id": ""
  },
  {
    "key": "VIDEO_ID_4",
    "title": "Patagonia road trip",
    "id": ""
  },
  {
    "key": "VIDEO_ID_6",
    "title": "Iceland northern lights",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_1",
    "title": "Jaffna: temples and northern flavours",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_2",
    "title": "Anuradhapura: the ancient capital",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_3",
    "title": "Polonnaruwa by bicycle",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_4",
    "title": "Sigiriya: climbing the Lion Rock",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_5",
    "title": "Trincomalee: blue bays and snorkelling",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_6",
    "title": "Kandy: lake, temple and drums",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_7",
    "title": "Colombo: street food and sea breeze",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_8",
    "title": "Nuwara Eliya: little England in the clouds",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_9",
    "title": "Sri Pada: the night climb",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_10",
    "title": "Ella: tea hills and the Nine Arches",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_11",
    "title": "Yala: leopards at dawn",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_12",
    "title": "Arugam Bay: surf and slow days",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_13",
    "title": "Galle Fort at golden hour",
    "id": ""
  },
  {
    "key": "VIDEO_ID_LK_14",
    "title": "Mirissa: whales and palm beaches",
    "id": ""
  },
  {
    "key": "VIDEO_ID_TRIP",
    "title": "Hill country run",
    "id": ""
  },
  {
    "key": "STORY_EPISODE",
    "title": "Beyond the mist",
    "id": ""
  }
];
window.STA_VIDEO = function(key){return (window.STA_CATALOG.find(x=>x.key===key)||{}).id || key;};
