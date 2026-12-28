const id=new URLSearchParams(location.search).get('id');
if(['tasks','library','cart','java','csv','chat'].includes(id))location.replace('../apps/'+id+'/');
else location.replace('../#desktop');
