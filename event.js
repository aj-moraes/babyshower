const event = {title:'Baby Shower — Our Little Explorer',location:'Oakville - Clubhouse, 451 Swann Ave, Alexandria, VA 22301',description:'Join us to celebrate Andreza & AJ! Please RSVP by January 3, 2027.',start:'20270117T180000Z',end:'20270117T220000Z'};
document.getElementById('dateText').textContent='Sunday, January 17, 2027';
document.getElementById('timeText').textContent='1:00 PM – 5:00 PM · Eastern Time';
document.getElementById('google').href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:event.title,dates:event.start+'/'+event.end,ctz:'America/New_York',location:event.location,details:event.description});
