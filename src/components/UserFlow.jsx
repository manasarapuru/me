import { useId } from 'react';

const LINE = 15; // the height of a line of text in a shape
const SKEW = 12; // how far a parallelogram leans

// The flows, by name; TALL has the same flows drawn top to bottom, for phones. A node has its `shape` (end: where the flow starts or finishes, io: something
// the user gives or is shown, step: an action, decision: a question), its centre, size and text, and
// `isNew` if its round added it. An edge runs through its points and ends in an arrow unless `plain`.
const FLOWS = {
  round1: {
    size: [760, 90],
    alt: 'Landing page, then enter a list of identifiers, submit the request, be notified the analysis is complete and download the results.',
    nodes: [
      { shape: 'end', x: 62, y: 45, w: 108, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 218, y: 45, w: 150, h: 56, text: ['Enter a list', 'of identifiers'] },
      { shape: 'step', x: 372, y: 45, w: 104, h: 56, text: ['Submit', 'request'] },
      { shape: 'io', x: 532, y: 45, w: 150, h: 56, text: ['Notified analysis', 'is complete'] },
      { shape: 'end', x: 692, y: 45, w: 116, h: 52, text: ['Download', 'results'] },
    ],
    edges: [
      { points: [[116, 45], [149, 45]] },
      { points: [[287, 45], [320, 45]] },
      { points: [[424, 45], [463, 45]] },
      { points: [[601, 45], [634, 45]] },
    ],
    labels: [],
  },
  round2: {
    size: [760, 380],
    alt: 'Landing page, then either enter a list of identifiers or upload a file in the accepted format. Submit the request, see the analysis status and be notified it is complete. Did all succeed? If yes, download the results. If no, the successful identifiers go to the download and the failed ones return to the landing page to try again.',
    nodes: [
      { shape: 'end', x: 71, y: 90, w: 108, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 250, y: 45, w: 160, h: 56, text: ['Enter a list', 'of identifiers'] },
      { shape: 'io', x: 250, y: 135, w: 160, h: 56, text: ['Upload a file in', 'the accepted format'], isNew: true },
      { shape: 'step', x: 430, y: 90, w: 104, h: 56, text: ['Submit', 'request'] },
      { shape: 'io', x: 610, y: 90, w: 150, h: 56, text: ['See analysis', 'status'], isNew: true },
      { shape: 'io', x: 610, y: 230, w: 150, h: 56, text: ['Notified analysis', 'is complete'] },
      { shape: 'decision', x: 430, y: 230, w: 152, h: 104, text: ['Did all', 'succeed?'], isNew: true },
      { shape: 'end', x: 250, y: 230, w: 124, h: 52, text: ['Download', 'results'] },
    ],
    edges: [
      { points: [[125, 90], [150, 90], [150, 45], [176, 45]] },
      { points: [[150, 90], [150, 135], [176, 135]] },
      { points: [[324, 45], [350, 45], [350, 90], [378, 90]] },
      { points: [[324, 135], [350, 135], [350, 90]], plain: true },
      { points: [[482, 90], [541, 90]] },
      { points: [[610, 118], [610, 202]] },
      { points: [[541, 230], [506, 230]] },
      { points: [[354, 230], [312, 230]] },
      { points: [[430, 282], [430, 312], [250, 312], [250, 256]] },
      { points: [[430, 312], [430, 360], [71, 360], [71, 116]] },
    ],
    labels: [
      { x: 333, y: 221, text: 'Yes' },
      { x: 446, y: 301, text: 'No' },
      { x: 340, y: 304, text: 'Successful identifiers' },
      { x: 250, y: 352, text: 'Failed identifiers: try again' },
    ],
  },
  backend1: {
    size: [760, 90],
    alt: 'Receive the request, run the matching workflow, format the results and make them ready to download.',
    nodes: [
      { shape: 'end', x: 90, y: 45, w: 124, h: 52, text: ['Receive', 'request'] },
      { shape: 'step', x: 283, y: 45, w: 136, h: 56, text: ['Run matching', 'workflow'] },
      { shape: 'step', x: 477, y: 45, w: 136, h: 56, text: ['Format', 'results'] },
      { shape: 'end', x: 670, y: 45, w: 130, h: 52, text: ['Ready to', 'download'] },
    ],
    edges: [
      { points: [[152, 45], [215, 45]] },
      { points: [[351, 45], [409, 45]] },
      { points: [[545, 45], [605, 45]] },
    ],
    labels: [],
  },
  backend2: {
    size: [770, 310],
    alt: 'Receive the request. For each identifier: does it exist, does it match a workflow and, after running the matching workflow, did it run? A no at any point reports the failure and the reason while the rest of the request keeps running. Otherwise the results are formatted and made ready to download.',
    nodes: [
      { shape: 'end', x: 66, y: 70, w: 108, h: 52, text: ['Receive', 'request'] },
      { shape: 'decision', x: 215, y: 70, w: 136, h: 104, text: ['Identifier', 'exists?'], isNew: true },
      { shape: 'decision', x: 385, y: 70, w: 136, h: 104, text: ['Matches a', 'workflow?'], isNew: true },
      { shape: 'step', x: 540, y: 70, w: 104, h: 56, text: ['Run matching', 'workflow'] },
      { shape: 'decision', x: 686, y: 70, w: 120, h: 104, text: ['Ran', 'correctly?'], isNew: true },
      { shape: 'io', x: 300, y: 240, w: 230, h: 56, text: ['Report the failed', 'identifier and the reason'], isNew: true },
      { shape: 'end', x: 540, y: 240, w: 116, h: 52, text: ['Ready to', 'download'] },
      { shape: 'step', x: 686, y: 240, w: 104, h: 56, text: ['Format', 'results'] },
    ],
    edges: [
      { points: [[120, 70], [147, 70]] },
      { points: [[283, 70], [317, 70]] },
      { points: [[453, 70], [488, 70]] },
      { points: [[592, 70], [626, 70]] },
      { points: [[215, 122], [215, 212]] },
      { points: [[385, 122], [385, 212]] },
      { points: [[686, 122], [686, 165], [450, 165], [450, 240], [409, 240]] },
      { points: [[746, 70], [758, 70], [758, 240], [738, 240]] },
      { points: [[634, 240], [598, 240]] },
    ],
    labels: [
      { x: 300, y: 62, text: 'Yes' },
      { x: 470, y: 62, text: 'Yes' },
      { x: 230, y: 144, text: 'No' },
      { x: 400, y: 144, text: 'No' },
      { x: 701, y: 144, text: 'No' },
      { x: 743, y: 158, text: 'Yes' },
      { x: 300, y: 292, text: 'The rest of the request keeps running' },
    ],
  },
  alz1: {
    size: [760, 90],
    alt: 'Landing page, then pick an analysis, pick its features on the next page and view the chart and table on a results page.',
    nodes: [
      { shape: 'end', x: 72, y: 45, w: 112, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 270, y: 45, w: 150, h: 56, text: ['Pick an', 'analysis'] },
      { shape: 'io', x: 475, y: 45, w: 150, h: 56, text: ['Pick its', 'features'] },
      { shape: 'end', x: 676, y: 45, w: 136, h: 52, text: ['View chart', 'and table'] },
    ],
    edges: [
      { points: [[128, 45], [201, 45]] },
      { points: [[339, 45], [406, 45]] },
      { points: [[544, 45], [608, 45]] },
    ],
    labels: [],
  },
  alz2: {
    size: [770, 226],
    alt: 'Landing page, then make a selection and the options update to match. More to choose? If yes, make another selection. If no, search and the chart and table load in place. Any choice can then be changed.',
    nodes: [
      { shape: 'end', x: 62, y: 60, w: 108, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 218, y: 60, w: 150, h: 56, text: ['Make a', 'selection'] },
      { shape: 'step', x: 380, y: 60, w: 124, h: 56, text: ['Options update', 'to match'], isNew: true },
      { shape: 'decision', x: 540, y: 60, w: 136, h: 104, text: ['More to', 'choose?'], isNew: true },
      { shape: 'step', x: 690, y: 60, w: 100, h: 56, text: ['Search'] },
      { shape: 'end', x: 690, y: 190, w: 130, h: 52, text: ['Chart and table', 'load in place'], isNew: true },
    ],
    edges: [
      { points: [[116, 60], [149, 60]] },
      { points: [[287, 60], [318, 60]] },
      { points: [[442, 60], [472, 60]] },
      { points: [[608, 60], [640, 60]] },
      { points: [[540, 112], [540, 140], [218, 140], [218, 88]] },
      { points: [[690, 88], [690, 164]] },
      { points: [[625, 190], [180, 190], [180, 88]] },
    ],
    labels: [
      { x: 624, y: 52, text: 'No' },
      { x: 556, y: 133, text: 'Yes' },
      { x: 400, y: 182, text: 'Change any choice' },
    ],
  },
  rag1: {
    size: [760, 160],
    alt: 'Open the tool, ask a question or pick an example and get an answer with its sources. A follow-up question? If yes, ask again. If no, done.',
    nodes: [
      { shape: 'end', x: 66, y: 60, w: 112, h: 52, text: ['Open the tool'] },
      { shape: 'io', x: 230, y: 60, w: 170, h: 56, text: ['Ask a question', 'or pick an example'] },
      { shape: 'io', x: 420, y: 60, w: 150, h: 56, text: ['Answer with', 'its sources'] },
      { shape: 'decision', x: 580, y: 60, w: 124, h: 104, text: ['Follow-up', 'question?'] },
      { shape: 'end', x: 712, y: 60, w: 80, h: 52, text: ['Done'] },
    ],
    edges: [
      { points: [[122, 60], [151, 60]] },
      { points: [[309, 60], [351, 60]] },
      { points: [[489, 60], [518, 60]] },
      { points: [[642, 60], [672, 60]] },
      { points: [[580, 112], [580, 145], [230, 145], [230, 88]] },
    ],
    labels: [
      { x: 657, y: 52, text: 'No' },
      { x: 596, y: 138, text: 'Yes' },
    ],
  },
  ragb1: {
    size: [760, 90],
    alt: 'Receive the question, retrieve the relevant context, generate the answer and return the answer with its sources.',
    nodes: [
      { shape: 'end', x: 90, y: 45, w: 124, h: 52, text: ['Receive', 'question'] },
      { shape: 'step', x: 283, y: 45, w: 136, h: 56, text: ['Retrieve', 'context'] },
      { shape: 'step', x: 477, y: 45, w: 136, h: 56, text: ['Generate', 'answer'] },
      { shape: 'end', x: 670, y: 45, w: 130, h: 52, text: ['Answer with', 'sources'] },
    ],
    edges: [
      { points: [[152, 45], [215, 45]] },
      { points: [[351, 45], [409, 45]] },
      { points: [[545, 45], [605, 45]] },
    ],
    labels: [],
  },
  ragb2: {
    size: [760, 340],
    alt: 'Receive the question, identify its purpose, call the data and tools, parse and link what comes back and retrieve the relevant context. Do the sources cover it? If no, say the sources don’t cover it. If yes, generate the answer, check it against the sources and return the answer with its sources.',
    nodes: [
      { shape: 'end', x: 66, y: 70, w: 108, h: 52, text: ['Receive', 'question'] },
      { shape: 'step', x: 205, y: 70, w: 120, h: 56, text: ['Identify the', 'purpose'], isNew: true },
      { shape: 'step', x: 345, y: 70, w: 120, h: 56, text: ['Call data', 'and tools'], isNew: true },
      { shape: 'step', x: 485, y: 70, w: 120, h: 56, text: ['Parse and', 'link'], isNew: true },
      { shape: 'step', x: 625, y: 70, w: 120, h: 56, text: ['Retrieve', 'context'] },
      { shape: 'decision', x: 625, y: 200, w: 128, h: 100, text: ['Sources', 'cover it?'], isNew: true },
      { shape: 'step', x: 465, y: 200, w: 112, h: 56, text: ['Generate', 'answer'] },
      { shape: 'step', x: 300, y: 200, w: 124, h: 56, text: ['Check against', 'sources'], isNew: true },
      { shape: 'end', x: 120, y: 200, w: 150, h: 52, text: ['Answer with', 'sources'] },
      { shape: 'io', x: 625, y: 300, w: 200, h: 56, text: ['Say the sources', 'don’t cover it'], isNew: true },
    ],
    edges: [
      { points: [[120, 70], [145, 70]] },
      { points: [[265, 70], [285, 70]] },
      { points: [[405, 70], [425, 70]] },
      { points: [[545, 70], [565, 70]] },
      { points: [[625, 98], [625, 150]] },
      { points: [[561, 200], [521, 200]] },
      { points: [[409, 200], [362, 200]] },
      { points: [[238, 200], [195, 200]] },
      { points: [[625, 250], [625, 272]] },
    ],
    labels: [
      { x: 541, y: 192, text: 'Yes' },
      { x: 641, y: 266, text: 'No' },
    ],
  },
};

const TALL = {
  round1: {
    size: [340, 404],
    nodes: [
      { shape: 'end', x: 170, y: 34, w: 124, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 170, y: 118, w: 160, h: 56, text: ['Enter a list', 'of identifiers'] },
      { shape: 'step', x: 170, y: 202, w: 124, h: 56, text: ['Submit', 'request'] },
      { shape: 'io', x: 170, y: 286, w: 160, h: 56, text: ['Notified analysis', 'is complete'] },
      { shape: 'end', x: 170, y: 370, w: 124, h: 52, text: ['Download', 'results'] },
    ],
    edges: [
      { points: [[170, 60], [170, 90]] },
      { points: [[170, 146], [170, 174]] },
      { points: [[170, 230], [170, 258]] },
      { points: [[170, 314], [170, 344]] },
    ],
    labels: [],
  },
  round2: {
    size: [380, 672],
    nodes: [
      { shape: 'end', x: 170, y: 34, w: 120, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 86, y: 130, w: 144, h: 56, text: ['Enter a list', 'of identifiers'] },
      { shape: 'io', x: 254, y: 130, w: 160, h: 56, text: ['Upload a file in', 'the accepted format'], isNew: true },
      { shape: 'step', x: 170, y: 230, w: 124, h: 56, text: ['Submit', 'request'] },
      { shape: 'io', x: 170, y: 314, w: 150, h: 56, text: ['See analysis', 'status'], isNew: true },
      { shape: 'io', x: 170, y: 398, w: 150, h: 56, text: ['Notified analysis', 'is complete'] },
      { shape: 'decision', x: 170, y: 506, w: 152, h: 104, text: ['Did all', 'succeed?'], isNew: true },
      { shape: 'end', x: 170, y: 630, w: 124, h: 52, text: ['Download', 'results'] },
    ],
    edges: [
      { points: [[170, 60], [170, 80], [86, 80], [86, 102]] },
      { points: [[170, 80], [254, 80], [254, 102]] },
      { points: [[86, 158], [86, 180], [170, 180], [170, 202]] },
      { points: [[254, 158], [254, 180], [170, 180]], plain: true },
      { points: [[170, 258], [170, 286]] },
      { points: [[170, 342], [170, 370]] },
      { points: [[170, 426], [170, 454]] },
      { points: [[170, 558], [170, 604]] },
      { points: [[246, 506], [290, 506], [290, 630], [232, 630]] },
      { points: [[290, 506], [362, 506], [362, 34], [230, 34]] },
    ],
    labels: [
      { x: 187, y: 585, text: 'Yes' },
      { x: 266, y: 498, text: 'No' },
      { x: 328, y: 575, text: 'Successful' },
      { x: 322, y: 436, text: 'Failed:' },
      { x: 322, y: 451, text: 'try again' },
    ],
  },
  backend1: {
    size: [340, 320],
    nodes: [
      { shape: 'end', x: 170, y: 34, w: 124, h: 52, text: ['Receive', 'request'] },
      { shape: 'step', x: 170, y: 118, w: 136, h: 56, text: ['Run matching', 'workflow'] },
      { shape: 'step', x: 170, y: 202, w: 136, h: 56, text: ['Format', 'results'] },
      { shape: 'end', x: 170, y: 286, w: 124, h: 52, text: ['Ready to', 'download'] },
    ],
    edges: [
      { points: [[170, 60], [170, 90]] },
      { points: [[170, 146], [170, 174]] },
      { points: [[170, 230], [170, 260]] },
    ],
    labels: [],
  },
  backend2: {
    size: [380, 708],
    nodes: [
      { shape: 'end', x: 130, y: 34, w: 120, h: 52, text: ['Receive', 'request'] },
      { shape: 'decision', x: 130, y: 138, w: 136, h: 104, text: ['Identifier', 'exists?'], isNew: true },
      { shape: 'decision', x: 130, y: 270, w: 136, h: 104, text: ['Matches a', 'workflow?'], isNew: true },
      { shape: 'step', x: 130, y: 378, w: 124, h: 56, text: ['Run matching', 'workflow'] },
      { shape: 'decision', x: 130, y: 486, w: 120, h: 104, text: ['Ran', 'correctly?'], isNew: true },
      { shape: 'step', x: 130, y: 594, w: 104, h: 56, text: ['Format', 'results'] },
      { shape: 'end', x: 130, y: 674, w: 116, h: 52, text: ['Ready to', 'download'] },
      { shape: 'io', x: 300, y: 270, w: 150, h: 72, text: ['Report the', 'failed identifier', 'and the reason'], isNew: true },
    ],
    edges: [
      { points: [[130, 60], [130, 86]] },
      { points: [[130, 190], [130, 218]] },
      { points: [[130, 322], [130, 350]] },
      { points: [[130, 406], [130, 434]] },
      { points: [[130, 538], [130, 566]] },
      { points: [[130, 622], [130, 648]] },
      { points: [[198, 138], [300, 138], [300, 234]] },
      { points: [[198, 270], [231, 270]] },
      { points: [[190, 486], [300, 486], [300, 306]] },
    ],
    labels: [
      { x: 147, y: 209, text: 'Yes' },
      { x: 147, y: 341, text: 'Yes' },
      { x: 147, y: 557, text: 'Yes' },
      { x: 214, y: 130, text: 'No' },
      { x: 212, y: 262, text: 'No' },
      { x: 208, y: 478, text: 'No' },
      { x: 300, y: 510, text: 'The rest of the' },
      { x: 300, y: 525, text: 'request keeps running' },
    ],
  },
  alz1: {
    size: [340, 320],
    nodes: [
      { shape: 'end', x: 170, y: 34, w: 124, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 170, y: 118, w: 150, h: 56, text: ['Pick an', 'analysis'] },
      { shape: 'io', x: 170, y: 202, w: 150, h: 56, text: ['Pick its', 'features'] },
      { shape: 'end', x: 170, y: 286, w: 136, h: 52, text: ['View chart', 'and table'] },
    ],
    edges: [
      { points: [[170, 60], [170, 90]] },
      { points: [[170, 146], [170, 174]] },
      { points: [[170, 230], [170, 260]] },
    ],
    labels: [],
  },
  alz2: {
    size: [340, 540],
    nodes: [
      { shape: 'end', x: 150, y: 34, w: 124, h: 52, text: ['Landing page'] },
      { shape: 'io', x: 150, y: 118, w: 150, h: 56, text: ['Make a', 'selection'] },
      { shape: 'step', x: 150, y: 202, w: 130, h: 56, text: ['Options update', 'to match'], isNew: true },
      { shape: 'decision', x: 150, y: 310, w: 136, h: 104, text: ['More to', 'choose?'], isNew: true },
      { shape: 'step', x: 150, y: 418, w: 104, h: 56, text: ['Search'] },
      { shape: 'end', x: 150, y: 502, w: 130, h: 52, text: ['Chart and table', 'load in place'], isNew: true },
    ],
    edges: [
      { points: [[150, 60], [150, 90]] },
      { points: [[150, 146], [150, 174]] },
      { points: [[150, 230], [150, 258]] },
      { points: [[150, 362], [150, 390]] },
      { points: [[150, 446], [150, 476]] },
      { points: [[218, 310], [260, 310], [260, 124], [218, 124]] },
      { points: [[215, 502], [326, 502], [326, 104], [222, 104]] },
    ],
    labels: [
      { x: 238, y: 302, text: 'Yes' },
      { x: 166, y: 380, text: 'No' },
      { x: 286, y: 440, text: 'Change any' },
      { x: 286, y: 455, text: 'choice' },
    ],
  },
  rag1: {
    size: [340, 456],
    nodes: [
      { shape: 'end', x: 150, y: 34, w: 124, h: 52, text: ['Open the tool'] },
      { shape: 'io', x: 150, y: 118, w: 180, h: 56, text: ['Ask a question', 'or pick an example'] },
      { shape: 'io', x: 150, y: 202, w: 150, h: 56, text: ['Answer with', 'its sources'] },
      { shape: 'decision', x: 150, y: 310, w: 124, h: 104, text: ['Follow-up', 'question?'] },
      { shape: 'end', x: 150, y: 418, w: 100, h: 52, text: ['Done'] },
    ],
    edges: [
      { points: [[150, 60], [150, 90]] },
      { points: [[150, 146], [150, 174]] },
      { points: [[150, 230], [150, 258]] },
      { points: [[150, 362], [150, 392]] },
      { points: [[212, 310], [290, 310], [290, 118], [234, 118]] },
    ],
    labels: [
      { x: 240, y: 302, text: 'Yes' },
      { x: 166, y: 380, text: 'No' },
    ],
  },
  ragb1: {
    size: [340, 320],
    nodes: [
      { shape: 'end', x: 170, y: 34, w: 124, h: 52, text: ['Receive', 'question'] },
      { shape: 'step', x: 170, y: 118, w: 136, h: 56, text: ['Retrieve', 'context'] },
      { shape: 'step', x: 170, y: 202, w: 136, h: 56, text: ['Generate', 'answer'] },
      { shape: 'end', x: 170, y: 286, w: 130, h: 52, text: ['Answer with', 'sources'] },
    ],
    edges: [
      { points: [[170, 60], [170, 90]] },
      { points: [[170, 146], [170, 174]] },
      { points: [[170, 230], [170, 260]] },
    ],
    labels: [],
  },
  ragb2: {
    size: [380, 790],
    nodes: [
      { shape: 'end', x: 150, y: 34, w: 124, h: 52, text: ['Receive', 'question'] },
      { shape: 'step', x: 150, y: 118, w: 124, h: 56, text: ['Identify the', 'purpose'], isNew: true },
      { shape: 'step', x: 150, y: 202, w: 124, h: 56, text: ['Call data', 'and tools'], isNew: true },
      { shape: 'step', x: 150, y: 286, w: 124, h: 56, text: ['Parse and', 'link'], isNew: true },
      { shape: 'step', x: 150, y: 370, w: 124, h: 56, text: ['Retrieve', 'context'] },
      { shape: 'decision', x: 150, y: 478, w: 128, h: 104, text: ['Sources', 'cover it?'], isNew: true },
      { shape: 'step', x: 150, y: 586, w: 120, h: 56, text: ['Generate', 'answer'] },
      { shape: 'step', x: 150, y: 670, w: 124, h: 56, text: ['Check against', 'sources'], isNew: true },
      { shape: 'end', x: 150, y: 754, w: 150, h: 52, text: ['Answer with', 'sources'] },
      { shape: 'io', x: 300, y: 586, w: 140, h: 56, text: ['Say the sources', 'don’t cover it'], isNew: true },
    ],
    edges: [
      { points: [[150, 60], [150, 90]] },
      { points: [[150, 146], [150, 174]] },
      { points: [[150, 230], [150, 258]] },
      { points: [[150, 314], [150, 342]] },
      { points: [[150, 398], [150, 426]] },
      { points: [[150, 530], [150, 558]] },
      { points: [[150, 614], [150, 642]] },
      { points: [[150, 698], [150, 728]] },
      { points: [[214, 478], [300, 478], [300, 558]] },
    ],
    labels: [
      { x: 166, y: 548, text: 'Yes' },
      { x: 240, y: 470, text: 'No' },
    ],
  },
};

function Shape({ shape, x, y, w, h }) {
  const [left, right, top, bottom] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2];
  if (shape === 'end') return <rect x={left} y={top} width={w} height={h} rx={h / 2} />;
  if (shape === 'decision') return <polygon points={`${x},${top} ${right},${y} ${x},${bottom} ${left},${y}`} />;
  if (shape === 'io') {
    return <polygon points={`${left + SKEW},${top} ${right},${top} ${right - SKEW},${bottom} ${left},${bottom}`} />;
  }
  return <rect x={left} y={top} width={w} height={h} rx="3" />;
}

function Drawing({ flow, alt, className }) {
  const marker = `user-flow-arrow-${useId().replace(/:/g, '')}`;
  const { size, nodes, edges, labels } = flow;

  return (
    <svg className={className} viewBox={`0 0 ${size[0]} ${size[1]}`} role="img" aria-label={alt}>
      <defs>
        <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" className="user-flow-head" />
        </marker>
      </defs>
      {edges.map((edge) => (
        <polyline
          key={edge.points.join(' ')}
          className="user-flow-line"
          points={edge.points.map((p) => p.join(',')).join(' ')}
          markerEnd={edge.plain ? undefined : `url(#${marker})`}
        />
      ))}
      {nodes.map((node) => (
        <g key={node.text.join(' ')} className={`user-flow-node is-${node.shape} ${node.isNew ? 'is-new' : ''}`}>
          <Shape {...node} />
          {node.text.map((line, i) => (
            <text key={line} x={node.x} y={node.y + 4.5 + (i - (node.text.length - 1) / 2) * LINE} textAnchor="middle">
              {line}
            </text>
          ))}
        </g>
      ))}
      {labels.map((label) => (
        <text key={`${label.x}-${label.y}`} className="user-flow-label" x={label.x} y={label.y} textAnchor="middle">
          {label.text}
        </text>
      ))}
    </svg>
  );
}

// A user flow drawn as a flowchart: pills for where it starts and ends, parallelograms for what the
// user gives or is shown, rectangles for actions and a diamond for a decision. `name` is its key in
// FLOWS. It runs left to right, or top to bottom on a phone; only one is shown at a time.
// `legend` says what the filled shapes mean.
export default function UserFlow({ name, legend = 'New in this round' }) {
  const flow = FLOWS[name];

  return (
    <figure className="user-flow">
      <div className="user-flow-box">
        <Drawing flow={flow} alt={flow.alt} className="is-wide" />
        <Drawing flow={TALL[name]} alt={flow.alt} className="is-tall" />
      </div>
      {flow.nodes.some((node) => node.isNew) && (
        <figcaption className="user-flow-legend">
          <span aria-hidden="true" /> {legend}
        </figcaption>
      )}
    </figure>
  );
}
