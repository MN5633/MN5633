(() => {
  const profile = 'https://github.com/MN5633';
  const repo = profile + '/MN5633';
  const entries = {
    canvas: ['Node Canvas','Connect terrain and color controls to a landscape, then export the result as SVG.',
      'In my desktop canvas project, nodes store data and connections describe how it flows. This small browser version uses the same idea. Drag a node and only the layout changes. Disconnect a wire and the landscape falls back to a default input. The preview and the downloaded SVG share the same geometry.'],
    cues: ['Cue Editor','Move a caption on the waveform, listen to the timing, then download the subtitles or audio.',
      'I built a timeline for editing spoken audio and checking subtitles. This example pairs the waveform with editable cues on a shared clock. The exported SRT stores timestamps in milliseconds. The 12-second soundscape is synthesized in your browser, so you can try the editor without uploading a recording.'],
    orders: ['Order Review','Compare two order sheets by purchase order and SKU, then export the discrepancies.',
      'One purchase order can contain several products, so the checker matches rows using both the order number and the SKU. It flags duplicate keys before comparing quantities and dates. Try the included sample or paste your own rows. The comparison runs locally in the browser.']
  };
  const current = location.pathname.split('/').pop().replace(/\.html$/, '');
  const demo = document.getElementById('demo');
  const root = demo ? './index.html' : '';
  const arrow = '<span aria-hidden="true">↗</span>';
  const brand = '<a class="lab-logo" href="./" aria-label="MN5633 home"><img src="./mark.svg" width="34" height="28" alt="">MN5633</a>';
  const head = '<a href="#'+ (demo ? 'demo':'main') +'" class="lab-skip">Skip to content</a><header class="lab-bar lab-wrap">'+brand+
    '<nav aria-label="Main" class="lab-nav"><a href="'+root+'#projects">Projects</a><a href="'+root+'#about">About</a><a href="./arcade.html">Arcade</a><a class="git-link" href="'+profile+'">GitHub '+arrow+'</a></nav></header>';
  const foot = '<footer class="lab-footer lab-wrap"><span>Augustine · MN5633</span><div><a href="./arcade.html">Arcade</a><a href="'+profile+'">GitHub '+arrow+'</a><a href="#top">Top ↑</a></div></footer>';
  document.body.id = 'top';
  document.body.insertAdjacentHTML('afterbegin',head);
  if (demo && entries[current]) {
    const [title, description, note] = entries[current];
    document.title = title + ' · Augustine';
    document.head.insertAdjacentHTML('beforeend','<link rel="icon" href="./mark.svg">');
    demo.insertAdjacentHTML('beforebegin','<div class="lab-wrap"><a class="lab-back" href="./index.html#projects">← All projects</a><div class="work-head"><div><h1>'+title+'</h1><p>'+description+'</p></div><a class="lab-link" href="'+repo+'/blob/main/'+current+'.html">View source '+arrow+'</a></div></div>');
    const others = Object.entries(entries).filter(([id])=>id!==current).map(([id, [name]])=>'<a class="lab-link" href="./'+id+'.html">'+name+' <span aria-hidden="true">→</span></a>').join('');
    demo.insertAdjacentHTML('afterend','<aside class="lab-note lab-wrap"><div><h2>How it works</h2><p>'+note+'</p></div><div><h2>More projects</h2>'+others+'</div></aside>');
  }
  document.body.insertAdjacentHTML('beforeend',foot);
})();
