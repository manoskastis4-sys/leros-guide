@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');

:root{
  --primary:#0b3a5b;
  --primary-dark:#082b43;
  --sand:#d8bd8b;
  --ivory:#faf8f2;
  --soft:#edf3f1;
  --text:#294957;
  --muted:#72838a;
  --white:#fff;
  --shadow:0 16px 45px rgba(11,58,91,.13);
}

*{
  box-sizing:border-box;
  margin:0;
  padding:0;
}

html{
  scroll-behavior:smooth;
}

body{
  background:var(--ivory);
  color:var(--text);
  font-family:"DM Sans",sans-serif;
  line-height:1.6;
}

.hero{
  min-height:680px;
  color:white;
  background:
    linear-gradient(90deg,rgba(8,43,67,.88),rgba(8,43,67,.25)),
    url("https://www.crithonisparadisehotel.com/wp-content/uploads/2018/03/slider1.jpg")
    center/cover;
}

.nav{
  position:absolute;
  top:0;
  left:0;
  z-index:10;
  width:100%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:24px 6%;
  border-bottom:1px solid rgba(255,255,255,.2);
  background:rgba(8,43,67,.2);
  backdrop-filter:blur(14px);
}

.logo{
  color:white;
  font-size:19px;
  font-weight:700;
  letter-spacing:2px;
  line-height:1.05;
  text-decoration:none;
}

.logo span{
  color:var(--sand);
}

.links{
  display:flex;
  gap:25px;
}

.links a{
  color:white;
  font-size:14px;
  text-decoration:none;
  transition:.25s;
}

.links a:hover{
  color:var(--sand);
}

.menu-btn{
  display:none;
  border:1px solid rgba(255,255,255,.6);
  border-radius:50%;
  padding:8px 11px;
  background:transparent;
  color:white;
  font-size:20px;
  cursor:pointer;
}

.hero-content{
  max-width:760px;
  padding:205px 8% 90px;
}

.eyebrow{
  color:var(--sand);
  font-size:11px;
  font-weight:700;
  letter-spacing:3px;
  text-transform:uppercase;
}

.hero h1{
  margin:20px 0;
  font:600 clamp(52px,8vw,95px)/1.02 "Playfair Display",serif;
}

.hero h1 em{
  color:#f0d8a6;
  font-style:normal;
}

.hero-content > p:not(.eyebrow){
  max-width:560px;
  font-size:19px;
}

.search{
  display:flex;
  gap:10px;
  max-width:900px;
  margin:45px 0 0;
  padding:10px;
  border-radius:22px;
  background:white;
  box-shadow:var(--shadow);
}

.search input,
.search select{
  flex:1;
  min-width:0;
  border:0;
  outline:0;
  padding:14px 16px;
  border-radius:15px;
  background:white;
  color:var(--text);
  font:inherit;
}

.search button,
.button{
  border:0;
  border-radius:30px;
  padding:14px 23px;
  background:var(--sand);
  color:var(--primary-dark);
  font:600 14px "DM Sans",sans-serif;
  text-decoration:none;
  cursor:pointer;
  transition:.25s;
}

.search button:hover,
.button:hover{
  transform:translateY(-3px);
  background:#c4a16d;
}

.section{
  max-width:1280px;
  margin:auto;
  padding:80px 6%;
}

.section h2{
  max-width:650px;
  margin:14px 0 35px;
  color:var(--primary);
  font:600 42px/1.15 "Playfair Display",serif;
}

.category-grid,
.cards{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:20px;
}

.category-card,
.card{
  overflow:hidden;
  border-radius:22px;
  background:white;
  box-shadow:0 10px 30px rgba(11,58,91,.09);
  transition:.3s;
}

.category-card:hover,
.card:hover{
  transform:translateY(-7px);
  box-shadow:var(--shadow);
}

.category-card{
  min-height:255px;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
  padding:22px;
  color:white;
  text-decoration:none;
  background:
    linear-gradient(to top,rgba(8,43,67,.82),rgba(8,43,67,.05)),
    var(--image) center/cover;
}

.category-card strong{
  font-size:30px;
}

.category-card h3{
  margin-top:8px;
  font-size:20px;
}

.category-card p{
  margin-top:5px;
  color:rgba(255,255,255,.85);
  font-size:14px;
}

.light{
  background:var(--soft);
}

.cards .card{
  display:flex;
  min-height:210px;
  flex-direction:column;
  justify-content:flex-end;
  padding:22px;
  color:white;
  text-decoration:none;
  background:
    linear-gradient(to top,rgba(8,43,67,.82),rgba(8,43,67,.08)),
    var(--image) center/cover;
}

.card h3{
  font-size:20px;
}

.card p{
  margin-top:5px;
  color:rgba(255,255,255,.86);
  font-size:14px;
}

.card .button{
  align-self:flex-start;
  margin-top:15px;
}

#beachCards .card{
  min-height:190px;
  background:
    linear-gradient(to top,rgba(8,43,67,.85),rgba(8,43,67,.12)),
    url("https://www.crithonisparadisehotel.com/wp-content/uploads/2014/05/amazing-crystal-waters.jpg")
    center/cover;
}

#eventCards .card{
  min-height:190px;
  background:
    linear-gradient(to top,rgba(8,43,67,.85),rgba(8,43,67,.1)),
    url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85")
    center/cover;
}

iframe{
  width:100%;
  height:390px;
  border:0;
  border-radius:24px;
  box-shadow:var(--shadow);
}

.outline{
  display:inline-block;
  margin-top:20px;
  border:1px solid var(--primary);
  border-radius:30px;
  padding:12px 22px;
  color:var(--primary);
  text-decoration:none;
  transition:.25s;
}

.outline:hover{
  background:var(--primary);
  color:white;
}

.business{
  padding:65px 6%;
  background:var(--primary);
  color:white;
  text-align:center;
}

.business h2{
  margin-bottom:10px;
  font:600 38px "Playfair Display",serif;
}

.business p{
  margin-bottom:10px;
  color:rgba(255,255,255,.8);
}

footer{
  padding:38px 20px;
  background:var(--primary-dark);
  color:white;
  text-align:center;
}

footer p{
  margin-top:7px;
  color:rgba(255,255,255,.7);
}

@media(max-width:760px){

  .hero{
    min-height:720px;
  }

  .nav{
    padding:20px 6%;
  }

  .links{
    display:none;
  }

  .links.open{
    position:absolute;
    top:75px;
    right:6%;
    display:flex;
    min-width:210px;
    flex-direction:column;
    gap:15px;
    padding:20px;
    border-radius:18px;
    background:var(--primary);
    box-shadow:var(--shadow);
  }

  .menu-btn{
    display:block;
  }

  .hero-content{
    padding:190px 7% 50px;
  }

  .search{
    flex-direction:column;
    margin-top:35px;
  }

  .search button{
    width:100%;
  }

  .section{
    padding:60px 6%;
  }

  .section h2{
    font-size:34px;
  }

  .category-grid,
  .cards{
    grid-template-columns:1fr;
  }
}
