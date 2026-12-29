window.addEventListener('keydown',e=>window.onyxKey?.(e),true);
function direct(staff){
 if(home||!hp||book.open||bagPanel.open||obsidian.paused||attackCD>0)return
 if(staff&&!hasStaff)return tell('Найди посох в сундуке')
 if(staff&&staffWait>0)return
 if(useStaff!==staff){useStaff=staff;equipUI()}
 strike()
}
