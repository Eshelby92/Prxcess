// The Crown used to live at the front door. Links that carry a room code still go to it.
if(/[?&](room|role)=/.test(location.search))location.replace('the-crown/'+location.search+location.hash);
