/* STORE 3 — department-store theme layer. Visual only: every link goes to the
   store's own pages; cart, prices and checkout stay in the app. */
(function () {
  /* LX_ISO: landings isoladas servem a página de outra rota (ex.: /lv-bb-ttk-6 = /w/dome-bb).
     lxPath() devolve a rota "efetiva" para o tema tratar a landing igual à página de origem. */
  function lxPath() {
    var p = location.pathname.replace(/\/+$/, '') || '/';
    var iso = window.__LX_ISO;
    return iso && p === '/' + iso.slug ? iso.as : p;
  }
  /* ===== LX_FBC_PERSIST: grava fbclid->_fbc (e _fbp) em cookie 1st-party na 1a visita,
     para que o Purchase server-side (CAPI, lido do cookie) sempre receba o click id do anúncio ===== */
  try {
    var _reg = (function () { var h = location.hostname.split('.'); return h.length > 2 ? h.slice(-2).join('.') : location.hostname; })();
    var _gc = function (n) { var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + n + '=([^;]+)')); return m ? m[1] : ''; };
    var _sc = function (n, v) { document.cookie = n + '=' + v + ';path=/;max-age=7776000;domain=.' + _reg + ';SameSite=Lax' + (location.protocol === 'https:' ? ';Secure' : ''); };
    var _qp = new URLSearchParams(location.search);
    var _fbclid = _qp.get('fbclid');
    if (_fbclid && !_gc('_fbc')) { _sc('_fbc', 'fb.1.' + Date.now() + '.' + _fbclid); }
    if (!_gc('_fbp')) { _sc('_fbp', 'fb.1.' + Date.now() + '.' + Math.floor(Math.random() * 1e10)); }
    var _ttclid = _qp.get('ttclid');
    if (_ttclid && !_gc('ttclid')) { _sc('ttclid', _ttclid); }
  } catch (e) {}
  /* ===== luxbagmx: tradução para espanhol (México) ===== */
  var LX = {"D": {"Sale": "Ofertas", "New In": "Novedades", "Designers": "Diseñadores", "Women": "Mujer", "Men": "Hombre", "Beauty": "Belleza", "Handbags": "Bolsas", "Jewellery & Watches": "Joyería y relojes", "Home & Lifestyle": "Hogar", "Gifts": "Regalos", "Food & Wine": "Gourmet", "Brazil": "México", "Sign In": "Iniciar sesión", "Register": "Registrarse", "Follow Us": "Síguenos", "The Store": "La tienda", "Plan Your Visit": "Planea tu visita", "Store Guide": "Guía de la tienda", "Restaurants": "Restaurantes", "News & Events": "Noticias y eventos", "Shopping Online": "Compras en línea", "Delivery": "Envíos", "Returns": "Devoluciones", "Track Your Order": "Rastrea tu pedido", "Return Your Order": "Devuelve tu pedido", "Hampers": "Canastas", "Customer Service": "Atención a clientes", "FAQs": "Preguntas frecuentes", "Contact Us": "Contáctanos", "Recalls": "Retiros de productos", "Cookie Policy": "Política de cookies", "About Us": "Nosotros", "Partnership Offers": "Ofertas de socios", "Careers": "Bolsa de trabajo", "Press": "Prensa", "Corporate Responsibility": "Responsabilidad corporativa", "Governance": "Gobierno corporativo", "Accessibility": "Accesibilidad", "Terms & Conditions": "Términos y condiciones", "Security & Privacy Policy": "Aviso de privacidad y seguridad", "Visit Our Stores": "Visita nuestras tiendas", "luxbagmx App": "App luxbagmx", "Harrods App": "App luxbagmx", "luxbagmx Group": "Grupo luxbagmx", "Harrods Group": "Grupo luxbagmx", "luxbagmx Rewards": "Recompensas luxbagmx", "Harrods Rewards": "Recompensas luxbagmx", "Harrods Collection": "Colección luxbagmx", "luxbagmx Collection": "Colección luxbagmx", "© 2026 luxbagmx Limited. All Rights Reserved": "© 2026 luxbagmx. Todos los derechos reservados", "© 2026 Harrods Limited. All Rights Reserved": "© 2026 luxbagmx. Todos los derechos reservados", "© 2026 Harrods. All rights reserved.": "© 2026 luxbagmx. Todos los derechos reservados.", "Seasonal Reductions: Up to 30% off selected styles –": "Rebajas de temporada: hasta 30% de descuento en estilos seleccionados –", "Shop Now": "Comprar ahora", "Shop the Edit": "Ver la selección", "Discover More": "Descubrir más", "Discover more": "Descubrir más", "Make It Yours": "Hazla tuya", "All Bags": "Todas las bolsas", "New Season": "Nueva temporada", "This Season": "Esta temporada", "New & Trending": "Novedades y tendencias", "The Women's Edit": "La selección para ella", "The Accessories Edit": "La selección de accesorios", "The Bag Selection": "La selección de bolsas", "The Detail": "El detalle", "Crafted for the Everyday": "Hecha para todos los días", "Iconic Pieces.": "Piezas icónicas.", "Extraordinary Prices.": "Precios extraordinarios.", "From Chanel to Louis Vuitton — discover the season's most coveted luxury pieces, curated exclusively for you.": "De Chanel a Louis Vuitton: descubre las piezas de lujo más deseadas de la temporada, seleccionadas especialmente para ti.", "The early edit — timeless silhouettes for your gifting season.": "La selección anticipada: siluetas atemporales para tu temporada de regalos.", "Four exclusive colourways for the season.": "Cuatro colores exclusivos para la temporada.", "The downtown bag that goes everywhere.": "La bolsa urbana que va contigo a todas partes.", "The iconic tote in monogram canvas.": "El tote icónico en lona monograma.", "Authentic Luxury": "Lujo auténtico", "Every piece verified": "Cada pieza verificada", "Complimentary Shipping": "Envío sin costo", "Free on every order": "Gratis en todos los pedidos", "30-Day Returns": "Devoluciones en 30 días", "No questions asked": "Sin preguntas", "Secure Payment": "Pago seguro", "SSL-encrypted checkout": "Pago cifrado con SSL", "Quality Checked": "Calidad revisada", "Premium materials, refined finish": "Materiales premium, acabado refinado", "Add to Bag": "Agregar a la bolsa", "Limited Stock — Only": "Existencias limitadas — solo", "Units In Stock": "piezas disponibles", "Local Shipping US": "Envío nacional", "Ships by": "Se envía el", "Trusted by 100K+ customers": "Más de 100 mil clientes confían en nosotros", "who ordered their bag here and wear theirs every day.": "que compraron su bolsa aquí y la usan todos los días.", "You may also like": "También te puede gustar", "Frequently Asked": "Preguntas frecuentes", "How long does shipping take?": "¿Cuánto tarda el envío?", "Is my payment secure?": "¿Mi pago es seguro?", "What is your return policy?": "¿Cuál es su política de devoluciones?", "What materials is it made of?": "¿De qué materiales está hecha?", "Ships within 72 business hours with tracking": "Se envía en 72 horas hábiles con número de rastreo", "Your Cart": "Tu bolsa", "Your Cart ": "Tu bolsa ", "Your cart is empty.": "Tu bolsa está vacía.", "Continue Shopping": "Seguir comprando", "Subtotal": "Subtotal", "Secure Checkout": "Pago seguro", "Secure checkout": "Pago seguro", "Add": "Agregar", "Add another": "Agregar otra", "Free gift": "Regalo", "FREE": "GRATIS", "Chanel CC Crystal Earrings": "Aretes Chanel CC de cristal", "LV Monogram Earrings": "Aretes LV Monogram", "Adjustable chain shoulder strap": "Correa de cadena ajustable", "Chain-and-leather strap": "Correa de cadena y piel", "Comfortable adjustable strap": "Correa ajustable y cómoda", "Comfortable shoulder handles": "Asas cómodas para el hombro", "Compact 20 cm format": "Formato compacto de 20 cm", "Durable coated canvas with leather trim": "Lona recubierta resistente con detalles en piel", "Everyday mini format": "Formato mini para diario", "Free exclusive cherry keychain included": "Incluye llavero exclusivo de cereza de regalo", "Fully lined interior": "Interior totalmente forrado", "Fully lined interior with card slots": "Interior forrado con ranuras para tarjetas", "Large everyday capacity": "Gran capacidad para diario", "Lined interior with card slots": "Interior forrado con ranuras para tarjetas", "Organized, fully lined interior": "Interior organizado y totalmente forrado", "Polished gold-tone hardware": "Herrajes dorados pulidos", "Polished hardware": "Herrajes pulidos", "Reinforced stitching": "Costuras reforzadas", "Removable matching pouch": "Pochette a juego desmontable", "Sculpted turn-lock closure with brass-tone hardware": "Cierre giratorio esculpido con herrajes tono latón", "Signature turn-lock closure": "Cierre giratorio característico", "Smooth polished leather": "Piel lisa pulida", "Soft pebbled leather in taupe brown": "Piel granulada suave en café topo", "Soft quilted premium leather": "Piel premium acolchada y suave", "Two straps: shoulder and crossbody": "Dos correas: de hombro y cruzada", "Adjustable shoulder strap": "Correa de hombro ajustable", "Coated canvas with leather trim": "Lona recubierta con detalles en piel", "Compact daily silhouette": "Silueta compacta para diario", "Embossed grained leather": "Piel granulada grabada", "Evening-ready mini format": "Formato mini ideal para la noche", "Lined interior": "Interior forrado", "Luminous ivory finish": "Acabado marfil luminoso", "Medium everyday capacity": "Capacidad mediana para diario", "Metallic quilted leather": "Piel acolchada metálica", "Rich burgundy tone": "Intenso tono vino", "Smooth zip closure": "Cierre de cremallera suave", "Tone-on-tone hardware": "Herrajes tono sobre tono", "Quilted leather, gold-tone chain, timeless silhouette.": "Piel acolchada, cadena dorada, silueta atemporal.", "Polished leather with a turn-lock closure.": "Piel pulida con cierre giratorio.", "Roomy monogram-style tote for everyday carry.": "Tote amplio estilo monograma para el día a día.", "Taupe-brown pebbled leather with a sculpted turn-lock closure.": "Piel granulada café topo con cierre giratorio esculpido.", "Compact crescent shape with an adjustable strap.": "Forma de media luna compacta con correa ajustable.", "Deep wine tone in soft quilted leather.": "Profundo tono vino en piel acolchada suave.", "Embossed black leather, softly structured.": "Piel negra grabada, de estructura suave.", "Ivory quilted leather with a soft, luminous finish.": "Piel acolchada marfil con acabado suave y luminoso.", "Metallic quilted leather for evening statements.": "Piel acolchada metálica para lucir de noche.", "Medium handbag in soft suede with rolled top handles and a removable strap.": "Bolsa mediana en gamuza suave con asas superiores enrolladas y correa desmontable.", "Soft hobo shoulder bag in supple leather with a curved silhouette and polished hardware.": "Bolsa hobo de hombro en piel flexible con silueta curva y herrajes pulidos.", "Soft hobo shoulder bag in black supple leather with a curved silhouette and polished hardware.": "Bolsa hobo de hombro en piel negra flexible con silueta curva y herrajes pulidos.", "Structured dome-shaped handbag in coated canvas with leather trim, top handles and a removable shoulder strap.": "Bolsa estructurada en forma de domo en lona recubierta con detalles en piel, asas superiores y correa de hombro desmontable.", "Structured shoulder bag in natural calfskin leather with gold-tone clasp closure and adjustable strap.": "Bolsa de hombro estructurada en piel de becerro natural con broche dorado y correa ajustable.", "Super mini shoulder bag in coated canvas with leather trim, sliding chain strap and a sculpted closure.": "Bolsa de hombro súper mini en lona recubierta con detalles en piel, correa de cadena deslizable y cierre esculpido.", "Medium city bag in black grained leather with polished hardware, top handles and a removable shoulder strap.": "Bolsa city mediana en piel granulada negra con herrajes pulidos, asas superiores y correa de hombro desmontable.", "Mini vanity bag in quilted lambskin leather with polished hardware, top handle and removable shoulder strap.": "Bolsa vanity mini en piel de cordero acolchada con herrajes pulidos, asa superior y correa de hombro desmontable.", "Slim pochette in coated canvas with leather trim and a fine gold-tone chain strap.": "Pochette delgada en lona recubierta con detalles en piel y fina correa de cadena dorada.", "Bucket bag in smooth leather with drawstring closure, braided detailing and adjustable shoulder strap.": "Bolsa bucket en piel lisa con cierre de cordón, detalles trenzados y correa de hombro ajustable.", "Medium shoulder bag in smooth leather with a flap closure, tassel detail and sliding chain strap.": "Bolsa de hombro mediana en piel lisa con solapa, borla y correa de cadena deslizable.", "Mini crossbody bag in signature coated canvas with leather trim, zip closure and adjustable strap.": "Bolsa cruzada mini en lona recubierta característica con detalles en piel, cierre de cremallera y correa ajustable.", "Mini shoulder bag in coated canvas with signature web stripe, leather trim and adjustable strap.": "Bolsa de hombro mini en lona recubierta con la icónica franja Web, detalles en piel y correa ajustable.", "Large structured tote in coated canvas with leather trim and a matching removable pouch. Spacious open interior with inner pocket, comfortable shoulder handles.": "Tote grande estructurado en lona recubierta con detalles en piel y pochette a juego desmontable. Interior amplio y abierto con bolsillo interno y asas cómodas.", "Large structured tote in coated canvas with leather trim and a matching removable pouch. Spacious open interior with inner pocket, comfortable shoulder handles. Ships within 72 business hours with tracking, 30-day returns.": "Tote grande estructurado en lona recubierta con detalles en piel y pochette a juego desmontable. Interior amplio y abierto con bolsillo interno y asas cómodas. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Medium handbag in soft suede with rolled top handles and a removable strap. Magnetic closure with a roomy lined interior. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa mediana en gamuza suave con asas superiores enrolladas y correa desmontable. Cierre magnético e interior forrado amplio. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini Bag 25 in black quilted leather with polished gold-tone hardware and an adjustable chain strap. Fully lined interior with an inner pocket. Approx. 18 x 18 x 9 cm. Ships within 72 business hours with tracking, 30-day returns.": "Mini Bag 25 en piel acolchada negra con herrajes dorados pulidos y correa de cadena ajustable. Interior totalmente forrado con bolsillo interno. Aprox. 18 x 18 x 9 cm. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Soft hobo shoulder bag in supple leather with a curved silhouette and polished hardware. Magnetic closure and lined interior with inner pocket. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa hobo de hombro en piel flexible con silueta curva y herrajes pulidos. Cierre magnético e interior forrado con bolsillo interno. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Structured 26 cm shoulder bag in taupe-brown pebbled leather with a sculpted turn-lock closure, detachable leather shoulder strap and a longer crossbody strap. Fully lined interior with card slots. Includes a free exclusive cherry leather keychain. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro estructurada de 26 cm en piel granulada café topo con cierre giratorio esculpido, correa de hombro de piel desmontable y una correa cruzada más larga. Interior forrado con ranuras para tarjetas. Incluye de regalo un llavero exclusivo de cereza en piel. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Structured dome-shaped handbag in coated canvas with leather trim, top handles and a removable shoulder strap. Zip closure and lined interior. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa estructurada en forma de domo en lona recubierta con detalles en piel, asas superiores y correa de hombro desmontable. Cierre de cremallera e interior forrado. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Structured shoulder bag in natural calfskin leather with gold-tone clasp closure and adjustable strap. Fully lined interior with card slots. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro estructurada en piel de becerro natural con broche dorado y correa ajustable. Interior forrado con ranuras para tarjetas. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Structured shoulder bag in smooth leather with turn-lock closure, chain-and-leather strap and lined interior with card slots. Approx. 20 cm. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro estructurada en piel lisa con cierre giratorio, correa de cadena y piel e interior forrado con ranuras para tarjetas. Aprox. 20 cm. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Super mini shoulder bag in coated canvas with leather trim, sliding chain strap and a sculpted closure. Lined interior with card slot. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro súper mini en lona recubierta con detalles en piel, correa de cadena deslizable y cierre esculpido. Interior forrado con ranura para tarjeta. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Medium city bag in black grained leather with polished hardware, top handles and a removable shoulder strap. Zip closure, lined interior with inner pocket. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa city mediana en piel granulada negra con herrajes pulidos, asas superiores y correa de hombro desmontable. Cierre de cremallera e interior forrado con bolsillo interno. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini vanity bag in quilted lambskin leather with polished hardware, top handle and removable shoulder strap. Structured, fully lined interior. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa vanity mini en piel de cordero acolchada con herrajes pulidos, asa superior y correa de hombro desmontable. Interior estructurado y totalmente forrado. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Slim pochette in coated canvas with leather trim and a fine gold-tone chain strap. Includes removable card holder and zip pouch. Ships within 72 business hours with tracking, 30-day returns.": "Pochette delgada en lona recubierta con detalles en piel y fina correa de cadena dorada. Incluye tarjetero y pochette con cremallera desmontables. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Bucket bag in smooth leather with drawstring closure, braided detailing and adjustable shoulder strap. Roomy lined interior. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa bucket en piel lisa con cierre de cordón, detalles trenzados y correa de hombro ajustable. Interior forrado amplio. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Compact shoulder bag in monogram-style coated canvas with leather trim and adjustable strap. Zip closure and lined interior. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro compacta en lona recubierta estilo monograma con detalles en piel y correa ajustable. Cierre de cremallera e interior forrado. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Medium shoulder bag in smooth leather with a flap closure, tassel detail and sliding chain strap. Lined interior with card slot. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro mediana en piel lisa con solapa, borla y correa de cadena deslizable. Interior forrado con ranura para tarjeta. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Medium tote in embossed black grained leather with matching removable pouch. Soft, roomy interior with inner pocket and comfortable shoulder handles. Ships within 72 business hours with tracking, 30-day returns.": "Tote mediano en piel granulada negra grabada con pochette a juego desmontable. Interior suave y amplio con bolsillo interno y asas cómodas. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini Bag 25 in burgundy quilted leather with gold-tone hardware and adjustable chain strap. Fully lined interior. Approx. 18 x 18 x 9 cm. Ships within 72 business hours with tracking, 30-day returns.": "Mini Bag 25 en piel acolchada color vino con herrajes dorados y correa de cadena ajustable. Interior totalmente forrado. Aprox. 18 x 18 x 9 cm. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini Bag 25 in metallic silver quilted leather with matching hardware and adjustable chain strap. Fully lined interior. Approx. 18 x 18 x 9 cm. Ships within 72 business hours with tracking, 30-day returns.": "Mini Bag 25 en piel acolchada plateada metálica con herrajes a juego y correa de cadena ajustable. Interior totalmente forrado. Aprox. 18 x 18 x 9 cm. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini Bag 25 in white quilted leather with gold-tone hardware and adjustable chain strap. Fully lined interior. Approx. 18 x 18 x 9 cm. Ships within 72 business hours with tracking, 30-day returns.": "Mini Bag 25 en piel acolchada blanca con herrajes dorados y correa de cadena ajustable. Interior totalmente forrado. Aprox. 18 x 18 x 9 cm. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini crossbody bag in signature coated canvas with leather trim, zip closure and adjustable strap. Lined interior with card slots. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa cruzada mini en lona recubierta característica con detalles en piel, cierre de cremallera y correa ajustable. Interior forrado con ranuras para tarjetas. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Mini shoulder bag in coated canvas with signature web stripe, leather trim and adjustable strap. Zip closure and lined interior. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa de hombro mini en lona recubierta con la icónica franja Web, detalles en piel y correa ajustable. Cierre de cremallera e interior forrado. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones.", "Soft hobo shoulder bag in black supple leather with a curved silhouette and polished hardware. Magnetic closure and lined interior with inner pocket. Ships within 72 business hours with tracking, 30-day returns.": "Bolsa hobo de hombro en piel negra flexible con silueta curva y herrajes pulidos. Cierre magnético e interior forrado con bolsillo interno. Se envía en 72 horas hábiles con número de rastreo y tiene 30 días para devoluciones."}, "N": [[" · Black", " · Negro"], [" - Black", " - Negro"], [" · White", " · Blanco"], [" · Silver", " · Plateado"], [" · Burgundy", " · Vino"], [" · Beige", " · Beige"], [" · Brown", " · Café"], [" in Black", " en negro"], [" in Natural Calfskin Leather", " en piel de becerro natural"], [" in Lambskin Leather", " en piel de cordero"], [" in Signature Canvas", " en lona Signature"], ["Medium Suede Handbag", "Bolsa mediana de gamuza"], ["Hobo Shoulder Bag", "Bolsa de hombro Hobo"], ["Medium Chain Shoulder Bag", "Bolsa de hombro mediana con cadena"], ["Leather Bucket Bag 37", "Bolsa bucket de piel 37"], ["Mini Vanity Bag", "Bolsa Mini Vanity"], ["Medium City Bag", "Bolsa City mediana"], ["Classique Shoulder Bag", "Bolsa de hombro Classique"], ["Mini Signature Canvas Crossbody", "Bolsa cruzada mini de lona Signature"], ["Mini Web Stripe Bag", "Bolsa mini Web Stripe"], ["Super Mini Chain Bag", "Bolsa súper mini con cadena"], ["Tabby 26 + Cherry Keychain Gift", "Tabby 26 + llavero de cereza de regalo"], ["Tabby Shoulder 20", "Tabby de hombro 20"], ["Alma BB Bag", "Bolsa Alma BB"], ["Medium Le City Bag", "Bolsa Le City mediana"], ["Mini YSL Vanity Bag", "Bolsa Mini YSL Vanity"], ["Mini Rowan Crossbody Bag", "Bolsa cruzada Mini Rowan"], ["Ophidia Mini Bag", "Bolsa mini Ophidia"], ["Le 37 Leather Bucket Bag", "Bolsa bucket Le 37 de piel"], ["Le 5 À 7 Hobo Bag", "Bolsa hobo Le 5 À 7"], ["Medium Kate Shoulder Bag", "Bolsa de hombro Kate mediana"], ["Bonnie Medium Suede Handbag", "Bolsa Bonnie mediana de gamuza"], ["Dionysus Super Mini Supreme Bag", "Bolsa Dionysus súper mini Supreme"], ["Classique Triomphe Bag", "Bolsa Classique Triomphe"], ["Tabby Shoulder", "Tabby de hombro"]]};
  var LXD = LX.D, LXN = LX.N, LXOUT = {};
  Object.keys(LXD).forEach(function (k) { LXOUT[LXD[k].trim()] = 1; });
  var WD = { Mon: 'lun', Tue: 'mar', Wed: 'mié', Thu: 'jue', Fri: 'vie', Sat: 'sáb', Sun: 'dom' };
  var MO = { Jan: 'ene', Feb: 'feb', Mar: 'mar', Apr: 'abr', May: 'may', Jun: 'jun', Jul: 'jul', Aug: 'ago', Sep: 'sep', Oct: 'oct', Nov: 'nov', Dec: 'dic' };
  function lxName(t) { for (var i = 0; i < LXN.length; i++) if (t.indexOf(LXN[i][0]) >= 0) t = t.split(LXN[i][0]).join(LXN[i][1]); return t; }
  function lxT(t) {
    if (LXOUT[t]) return t;
    if (Object.prototype.hasOwnProperty.call(LXD, t)) return LXD[t].trim();
    var m = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/.exec(t);
    if (m) return WD[m[1]] + ', ' + m[3] + ' ' + MO[m[2]];
    return lxName(t);
  }
  var LXSKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  function lxTranslate() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var v = n.nodeValue; if (!v || v.trim().length < 2) return NodeFilter.FILTER_REJECT;
        var e = n.parentElement; if (!e || LXSKIP[e.tagName] || e.closest('.nd-homeroot,.nd-nav,.nd-search,.nd-crumbs,.nd-count,.nd-ltiles,.nd-tabs,.nd-ctl,.p-foot,.p-ann,#lx-pay')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue, t = v.trim(), r = lxT(t);
      if (r !== t) { var a = v.match(/^\s*/)[0], b = v.match(/\s*$/)[0]; n.nodeValue = a + r + b; }
    }
    [].forEach.call(document.querySelectorAll('input[placeholder]'), function (i) { var p = i.getAttribute('placeholder'), r = /search/i.test(p) ? '\u00bfQu\u00e9 deseas buscar?' : lxT(p); if (r !== p) i.setAttribute('placeholder', r); });
  }

  var P = [{"h": "/w/b25-blk", "i": "/assets/c9968419-487a-4921-933a-31343f9b1d7d/chanel25mini-black-nobg.png", "b": "CHANEL", "n": "Chanel 25 Mini - Black", "p": 349.0, "mx": 4900, "c": 6098.0}, {"h": "/w/b25-brg", "i": "/assets/492d65ed-ba73-4e32-aba1-a38ae4b6e6c0/bag-main.png", "b": "CHANEL", "n": "Chanel 25 Mini · Burgundy", "p": 349.0, "mx": 4900, "c": 6098.0}, {"h": "/w/b25-slv", "i": "/assets/c6cbbc26-cbc3-4443-8d1d-32486f72e663/bag-main.png", "b": "CHANEL", "n": "Chanel 25 Mini · Silver", "p": 349.0, "mx": 4900, "c": 6098.0}, {"h": "/w/b25-wht", "i": "/assets/fd2855a5-c79b-442e-bc10-bd231bbb9484/bag-main.png", "b": "CHANEL", "n": "Chanel 25 Mini · White", "p": 349.0, "mx": 4900, "c": 6098.0}, {"h": "/w/city-blk", "i": "https://balenciaga.dam.kering.com/asset/79c9b8b0-4605-42cf-83c7-290499bf1983/Large/8657602ACLR1000_F.jpg?v=1", "b": "BALENCIAGA", "n": "Balenciaga Medium City Bag · Black", "p": 1495.0, "c": 2990.0}, {"h": "/w/clsq-sh-nat", "i": "https://image.celine.com/asset/9154eb06-393a-40e5-9061-e4fad7e57542/187363BFN-04LU_1_LIB.jpg?V2&im=Resize=(1440)", "b": "CELINE", "n": "Celine Classique Shoulder Bag", "p": 2175.0, "c": 4350.0}, {"h": "/w/sh-26-brn", "i": "/assets/8ca189b5-fa8f-4941-8c62-516dc927dfc0/tabby26-266.png", "b": "COACH", "n": "Coach Tabby 26 + Cherry Keychain Gift", "p": 237.5, "c": 475.0}, {"h": "/w/web-str", "i": "https://assets.levelshoes.com/cdn-cgi/image/width=720,height=1008,quality=85,format=webp/media/catalog/product/7/6/764960facjt9641_1.jpg?ts=20260506022536", "b": "GUCCI", "n": "Gucci Mini Web Stripe Bag", "p": 425.0, "c": 850.0}, {"h": "/w/smc-bag", "i": "/assets/54aa7716-3f4b-4f80-a6c0-2af1ea2d2418/dionysus-super-mini-1.png", "b": "GUCCI", "n": "Gucci Super Mini Chain Bag", "p": 420.0, "c": 840.0}, {"h": "/w/dome-bb", "i": "https://br.louisvuitton.com/images/is/image/lv/1/PP_VP_L/louis-vuitton-bolsa-alma-bb--M46990_PM2_Front%20view.png?wid=1090&hei=1090", "b": "LOUIS VUITTON", "n": "Louis Vuitton Alma BB", "p": 280.0, "mx": 4900, "c": 1980.0}, {"h": "/w/mono-sh", "i": "/assets/26f92db1-4567-4d45-a081-2c671b379708/bag-main.png", "b": "LOUIS VUITTON", "n": "Louis Vuitton Monogram Boulogne", "p": 1350.0, "c": 2700.0}, {"h": "/w/tote-gm-bge", "i": "/assets/ad882e81-b61f-4366-b0ad-a527fc228003/bag-main.png", "b": "LOUIS VUITTON", "n": "Louis Vuitton Neverfull GM · Beige", "p": 1155.0, "c": 2310.0}, {"h": "/w/tote-mm-nr", "i": "/assets/67957327-c423-420b-8076-7a599ca8963e/bag-main.png", "b": "LOUIS VUITTON", "n": "Louis Vuitton Neverfull MM · Noir Empreinte", "p": 1525.0, "c": 3050.0}, {"h": "/w/chn-poch", "i": "https://br.louisvuitton.com/images/is/image/lv/1/PP_VP_L/louis-vuitton-bolsa-pochette-felicie--M81896_PM2_Front%20view.png?wid=1090&hei=1090", "b": "LOUIS VUITTON", "n": "Louis Vuitton Pochette Félicie", "p": 815.0, "c": 1630.0}, {"h": "/w/suede-md", "i": "https://cdn-images.farfetch-contents.com/24/40/17/58/24401758_54399139_1000.jpg", "b": "PRADA", "n": "Prada Medium Suede Handbag", "p": 1850.0, "c": 3700.0}, {"h": "/w/hobo-sh", "i": "https://assets.levelshoes.com/cdn-cgi/image/width=720,height=1008,quality=85,format=webp/media/catalog/product/6/5/657228b870w6413_1.jpg?ts=20260417022558", "b": "SAINT LAURENT", "n": "Saint Laurent Hobo Shoulder Bag", "p": 1250.0, "c": 2500.0}, {"h": "/w/hobo-sh-blk", "i": "https://assets.levelshoes.com/cdn-cgi/image/width=720,height=1008,quality=85,format=webp/media/catalog/product/6/5/657228b870w1000_1.jpg?ts=20250411040514", "b": "SAINT LAURENT", "n": "Saint Laurent Hobo Shoulder Bag · Black", "p": 1250.0, "c": 2500.0}, {"h": "/w/bucket-37", "i": "https://cdn-images.farfetch-contents.com/19/36/10/54/19361054_54566612_1000.jpg", "b": "SAINT LAURENT", "n": "Saint Laurent Leather Bucket Bag 37", "p": 1450.0, "c": 2900.0}, {"h": "/w/chain-sh-md", "i": "https://cdn-images.farfetch-contents.com/12/51/32/33/12513233_36486715_1000.jpg", "b": "SAINT LAURENT", "n": "Saint Laurent Medium Chain Shoulder Bag", "p": 1225.0, "c": 2450.0}, {"h": "/w/vanity-lmb", "i": "https://saint-laurent.dam.kering.com/m/595663833628267/Large-7667311EL076195_A.jpg?v=2", "b": "SAINT LAURENT", "n": "Saint Laurent Mini Vanity Bag", "p": 625.0, "c": 1250.0}];
  var BR = { 'CHANEL': 'Chanel', 'BALENCIAGA': 'Balenciaga', 'CELINE': 'Celine', 'COACH': 'Coach', 'GUCCI': 'Gucci', 'LOUIS VUITTON': 'Louis Vuitton', 'PRADA': 'Prada', 'SAINT LAURENT': 'Saint Laurent' };
  P.forEach(function (x) { x.b = BR[x.b] || x.b; });
  var fmt = function (v) { return window.__lxFmt ? window.__lxFmt(Number(v)) : ''; };
  var money = function (v) { return '<span data-usd="' + Number(v) + '">' + fmt(v) + '</span>'; };
  var moneyMx = function (v) { return '<span data-mxn="' + Number(v) + '">$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</span>'; };
  var priceOf = function (x) { return x.mx ? moneyMx(x.mx) : money(x.p); };
  function refreshPrices() {
    if (!window.__lxFmt) return;
    [].forEach.call(document.querySelectorAll('[data-usd]'), function (e) { var t = fmt(e.getAttribute('data-usd')); if (e.textContent !== t) e.textContent = t; });
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var by = function (h) { for (var i = 0; i < P.length; i++) if (P[i].h === h) return P[i]; };
  var SEARCH_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#191a1b" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-nd]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var to = a.getAttribute('href');
    if (to !== location.pathname) { history.pushState({}, '', to); window.dispatchEvent(new PopStateEvent('popstate', { state: {} })); }
    window.scrollTo(0, 0); schedule();
  }, true);

  function nameHTML(x) { var n = x.n.indexOf(x.b) === 0 ? x.n.slice(x.b.length).trim() : x.n; return '<b>' + esc(x.b) + '</b> ' + esc(lxName(n)); }
  function card(x) {
    var pr = '<span><b>' + priceOf(x) + '</b></span>';
    return '<a class="nd-card" data-nd href="' + x.h + '"><div class="im"><img loading="lazy" src="' + esc(x.i) + '" alt="' + esc(x.n) + '">' +
      '</div>' +
      '<div class="tx"><p class="nm">' + nameHTML(x) + '</p><div class="pr">' + pr + '</div></div></a>';
  }
  function rail(id, list) { return '<div class="nd-rail" id="' + id + '">' + list.map(card).join('') + '</div>'; }
  function arrows(id) { return '<div class="nd-arrows"><button type="button" data-rail="' + id + '" data-d="-1" aria-label="Anterior">&#8249;</button><button type="button" data-rail="' + id + '" data-d="1" aria-label="Siguiente">&#8250;</button></div>'; }
  function cat(h, label, href) { var x = by(h); return '<a class="nd-cat" data-nd href="' + href + '"><div class="im"><img loading="lazy" src="' + esc(x.i) + '" alt="' + esc(label) + '"></div><span>' + label + '</span></a>'; }
  function brand(h, label, href) { var x = by(h); return '<a class="nd-brand" data-nd href="' + href + '"><div class="im"><img loading="lazy" src="' + esc(x.i) + '" alt="' + esc(label) + '"></div><b>' + label + '</b><span>Comprar</span></a>'; }
  var PICK_TABS = ['All', 'Chanel', 'Louis Vuitton', 'Saint Laurent', 'Coach', 'Gucci'];
  function picks(tab) { return P.filter(function (x) { return tab === 'All' || x.b === tab; }).slice(0, 10); }

  var IMG = function (h) { return esc(by(h).i); };
  function car(id, cls, items) { return '<div class="p-car ' + cls + '" id="' + id + '"><div class="p-cr">' + items.join('') + '</div><div class="p-dt">' + items.map(function (_, k) { return '<i' + (k ? '' : ' class="on"') + '></i>'; }).join('') + '</div></div>'; }
  function tile(h, label, href, cls) { return '<a class="p-tile ' + (cls || '') + '" data-nd href="' + (href || h) + '"><div class="im"><img loading="lazy" src="' + IMG(h) + '" alt="' + esc(label) + '"></div><span>' + label + '</span></a>'; }
  function pcard(h, title, sub, href) { return '<a class="p-card" data-nd href="' + (href || h) + '"><div class="im"><img loading="lazy" src="' + IMG(h) + '" alt="' + esc(title) + '"></div><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</a>'; }
  function panel(h, title, kicker, text, href) { return '<a class="p-panel" data-nd href="' + (href || h) + '"><div class="im"><img loading="lazy" src="' + IMG(h) + '" alt=""></div><div class="bx"><h3>' + title + '</h3><b>' + kicker + '</b><p>' + text + '</p><i>Descubrir &gt;</i></div></a>'; }
  function head(t, sub, cls) { return '<div class="p-hd ' + (cls || '') + '"><h2>' + t + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
  function hslide(img, inner, href, cls) { return '<a class="p-hs ' + (cls || '') + '" data-nd href="' + href + '"><img src="' + img + '" alt=""><div class="sh"></div><div class="tx">' + inner + '</div></a>'; }
  function homeHTML() {
    var from = by('/w/b25-blk');
    return '<div class="p-home">' +
      '<a class="p-cin" data-nd href="/bags"><small>Obtén</small><b>Hasta 50%</b><span>de descuento en bolsas<br>de diseñador<em>En artículos seleccionados. Hasta agotar existencias.</em></span></a>' +
      '<div class="p-hero" id="p-hero"><div class="p-track">' +
        hslide('/assets/lifestyle-street-K0NL-Dbw.jpg', '<h2>Por fin es<br><u>Navidad</u></h2><p>Soy totalmente luxbagmx</p><div class="g"><small>Hasta</small><b>50%</b><span>de descuento<br>en bolsas de diseñador</span></div><p class="d">Diciembre 2026</p><i>Descubrir &gt;</i>', '/bags', 'h1') +
        hslide('/assets/363d92be-bb85-4144-a0cc-d3f62c44bd2b/luxury-ig-2.png', '<p class="k">Chanel</p><h2>25 Mini</h2><div class="g"><small>Desde</small><b class="pr">' + priceOf(from) + '</b></div><p class="d">Con aretes Chanel CC de regalo</p><i>Comprar ahora &gt;</i>', '/w/b25-blk', 'h2') +
        hslide('/assets/banner-collection-D1GwLFlV.jpg', '<p class="k">Nueva colección</p><h2>Las bolsas<br>más deseadas</h2><i>Ver todo &gt;</i>', '/bags', 'h3') +
      '</div></div><div class="p-hdots"><i class="on"></i><i></i><i></i></div>' +
      car('p-c1', 'cats', [tile('/w/hobo-sh-blk', 'Bolsas de hombro', '/w/hobo-sh'), tile('/w/tote-gm-bge', 'Totes'), tile('/w/b25-blk', 'Mini bolsas'), tile('/w/chn-poch', 'Cruzadas'), tile('/w/vanity-lmb', 'De noche'), tile('/w/clsq-sh-nat', 'Clásicos')]) +
      '<a class="p-flash" data-nd href="/bags"><div class="t"><b>-50%</b><span>Flash<br>Sale</span></div><p>Encuentra el regalo ideal con este <b>50% de descuento</b> en bolsas de diseñador: <b class="y">CHANEL, LOUIS VUITTON Y MÁS</b></p><small>En artículos seleccionados, hasta agotar existencias.</small><div class="ph"><img src="' + IMG('/w/b25-brg') + '" alt=""><img src="' + IMG('/w/b25-blk') + '" alt=""><img src="' + IMG('/w/tote-mm-nr') + '" alt=""></div></a>' +
      head('Emblemas de Distinción', 'Creaciones de legado eterno') +
      car('p-c2', 'one', [pcard('/w/b25-blk', 'Chanel', 'Acolchado de puro arte'), pcard('/w/tote-gm-bge', 'Louis Vuitton', 'Legado en cada viaje'), pcard('/w/hobo-sh-blk', 'Saint Laurent', 'Líneas de alta costura', '/w/hobo-sh')]) +
      '<a class="p-cin2" data-nd href="/bags"><span>Recibe tu bolsa <em>a tiempo para Navidad</em></span><small>Enviamos en</small><b>72 horas hábiles</b><small class="s">Con número de rastreo a todo México</small><i>Consulta envíos &gt;</i></a>' +
      '<a class="p-big" data-nd href="/bags"><img loading="lazy" src="/assets/banner-collection-D1GwLFlV.jpg" alt=""><div class="sh"></div><div class="tx"><h2>Gifting</h2><p>Encuentra los obsequios más exclusivos para celebrar la alegría de estar juntos</p><span>Descubrir</span></div></a>' +
      car('p-c3', 'two', [pcard('/w/b25-wht', 'Detalles para ella'), pcard('/w/vanity-lmb', 'Para la noche'), pcard('/w/sh-26-brn', 'Con regalo incluido'), pcard('/w/smc-bag', 'Mini bolsas'), pcard('/w/tote-mm-nr', 'Para el día a día')]) +
      head('Ofertas para ti', 'Lo más buscado con precio especial') +
      '<div class="nd-tabs" id="nd-picktabs">' + PICK_TABS.map(function (t, i) { return '<button type="button" data-t="' + t + '"' + (i ? '' : ' class="on"') + '>' + (t === 'All' ? 'Rebajas' : t) + '</button>'; }).join('') + '</div>' +
      rail('nd-r1', picks('All')) +
      head('Distinción de <span>TEMPORADA</span>', 'Estilo que define la estación') +
      car('p-c4', 'one', [pcard('/w/b25-brg', 'Tonos vino', 'El color de la temporada'), pcard('/w/clsq-sh-nat', 'Piel natural', 'Clásicos que nunca pasan'), pcard('/w/b25-slv', 'Brillo metálico', 'Para lucir de noche')]) +
      car('p-c5', 'pan', [panel('/w/b25-blk', 'Piezas que trascienden', 'Elegancia sin reglas', 'Bolsas icónicas diseñadas para acompañarte en cada momento. Hasta 50% de descuento en piezas seleccionadas.', '/w/b25-blk'), panel('/w/clsq-sh-nat', 'Clásicos que perduran', 'Piel natural, diseño atemporal', 'La elegancia de siempre con el precio que esperabas. Descubre los clásicos de la temporada.', '/w/clsq-sh-nat')]) +
      head('La calidez del diseño', 'Tendencias exclusivas pensadas para elevar tu look', 'l up') +
      car('p-c6', 'tall', [pcard('/w/suede-md', 'Gamuza de temporada'), pcard('/w/city-blk', 'Piel granulada'), pcard('/w/web-str', 'Lona icónica'), pcard('/w/mono-sh', 'Monograma clásico')]) +
      '<div class="p-hd l"><small>Disfruta sin límites</small><h2 class="big">Compra con estilo</h2><p>Descubre las últimas tendencias con la tranquilidad que mereces.</p></div>' +
      car('p-c7', 'pay', [
        '<div class="pc"><small>Obtén</small><div><b>50%</b><span>de descuento</span></div><h4>Rebajas<br><em>de temporada</em></h4><p>En bolsas seleccionadas</p><i>Hasta agotar existencias</i></div>',
        '<div class="pc"><small>Envío</small><div><b>0</b><span>costo a todo México</span></div><h4>Envío<br><em>gratis</em></h4><p>En todos los pedidos</p><i>Con número de rastreo</i></div>',
        '<div class="pc"><small>Hasta</small><div><b>30</b><span>días para devoluciones</span></div><h4>Devolución<br><em>fácil</em></h4><p>Sin preguntas</p><i>Consulta la política</i></div>',
        '<div class="pc"><small>Pago</small><div><b>SSL</b><span>100% protegido</span></div><h4>Compra<br><em>segura</em></h4><p>Datos cifrados</p><i>En cada pedido</i></div>']) +
      head('Hora de brillar', 'Viste tus noches con el espíritu de la temporada') +
      car('p-c8', 'one', [pcard('/w/b25-slv', 'Noche plateada', 'Sueños de brillo y cristal'), pcard('/w/vanity-lmb', 'Vanity de noche', 'Pequeña y luminosa'), pcard('/w/smc-bag', 'Mini cadena', 'Detalles que deslumbran')]) +
      head('Piezas para celebrar', 'Renueva tu estilo esta temporada', 'up') +
      '<div class="p-grid">' + tile('/w/tote-mm-nr', 'Totes', null, 'g') + tile('/w/b25-wht', 'Acolchadas', null, 'g') + tile('/w/bucket-37', 'Bucket', null, 'g') + tile('/w/chain-sh-md', 'Con cadena', null, 'g') + '</div>' +
      panel('/w/b25-wht', 'Chanel', 'Celebrando con Chanel', 'Para las fiestas, la 25 Mini llega con aretes Chanel CC de cristal de regalo. Vive una experiencia de ensueño.', '/w/b25-wht') +
      head('Marcas que cautivan', '', 'up') +
      '<div class="p-grid">' + tile('/w/b25-blk', 'Chanel', null, 'g') + tile('/w/tote-gm-bge', 'Louis Vuitton', null, 'g') + tile('/w/chain-sh-md', 'Saint Laurent', '/w/hobo-sh', 'g') + tile('/w/smc-bag', 'Gucci', null, 'g') + tile('/w/suede-md', 'Prada', null, 'g') + tile('/w/city-blk', 'Balenciaga', null, 'g') + '</div>' +
      head('Encuentra la bolsa perfecta', '', 'up') +
      rail('nd-r2', ['/w/tote-gm-bge', '/w/tote-mm-nr', '/w/mono-sh', '/w/chain-sh-md', '/w/hobo-sh', '/w/sh-26-brn', '/w/vanity-lmb', '/w/web-str', '/w/suede-md'].map(by)) +
      '<div class="p-seo"><b>Más opciones de regalos</b><div>' + ['Bolsas Chanel', 'Bolsas Louis Vuitton', 'Bolsas Saint Laurent', 'Bolsas Gucci', 'Bolsas Coach', 'Bolsas Prada', 'Bolsas Celine', 'Bolsas Balenciaga', 'Bolsas de hombro', 'Totes de mujer', 'Mini bolsas', 'Bolsas cruzadas'].map(function (t) { return '<a data-nd href="/bags">' + t + '</a>'; }).join('') + '</div></div>' +
      '</div>';
  }
  function wireHome(w) {
    var hero = w.querySelector('#p-hero'), hdots = w.querySelector('.p-hdots'), cur = 0, n = 3, timer;
    function go(k) { cur = (k + n) % n; hero.querySelector('.p-track').style.transform = 'translateX(' + (-100 * cur) + '%)'; [].forEach.call(hdots.querySelectorAll('i'), function (d, i) { d.classList.toggle('on', i === cur); }); }
    hdots.addEventListener('click', function (e) { var d = e.target.closest('i'); if (d) { go([].indexOf.call(hdots.children, d)); auto(); } });
    [].forEach.call(w.querySelectorAll('.p-car'), function (c) {
      var cr = c.querySelector('.p-cr'), dots = c.querySelectorAll('.p-dt i');
      function upd() { var it = cr.children[0]; if (!it) return; var step = it.getBoundingClientRect().width + 12; var k = Math.round(cr.scrollLeft / step); if (cr.scrollLeft + cr.clientWidth >= cr.scrollWidth - 4) k = dots.length - 1; [].forEach.call(dots, function (d, i) { d.classList.toggle('on', i === k); }); }
      cr.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
      [].forEach.call(dots, function (d, i) { d.addEventListener('click', function () { var it = cr.children[i]; if (it) cr.scrollTo({ left: it.offsetLeft - cr.offsetLeft, behavior: 'smooth' }); }); });
    });
    function auto() { clearInterval(timer); timer = setInterval(function () { if (!document.body.contains(hero)) { clearInterval(timer); return; } go(cur + 1); }, 5000); }
    if (hero) {
      auto();
      var sx = null;
      hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); auto(); } sx = null; });
    }
    w.addEventListener('click', function (e) {

      var t = e.target.closest('#nd-picktabs button');
      if (t) {
        [].forEach.call(t.parentNode.children, function (b) { b.classList.toggle('on', b === t); });
        var r = w.querySelector('#nd-r1'); r.innerHTML = picks(t.dataset.t).map(card).join(''); r.scrollLeft = 0; return;
      }
      var a = e.target.closest('button[data-rail]');
      if (a) { var el = w.querySelector('#' + a.dataset.rail); el.scrollBy({ left: Number(a.dataset.d) * el.clientWidth * 0.8, behavior: 'smooth' }); }
    });
  }

  var NAV = [['Ofertas', '/bags', 'sale'], ['Novedades', '/bags'], ['Bolsas', '/bags'], ['Chanel', '/w/b25-blk'], ['Louis Vuitton', '/w/tote-gm-bge'], ['Saint Laurent', '/w/hobo-sh'], ['Coach', '/w/sh-26-brn'], ['Gucci', '/w/smc-bag'], ['Balenciaga', '/w/city-blk'], ['Celine', '/w/clsq-sh-nat'], ['Prada', '/w/suede-md']];
  function ensureChrome() {
    var header = document.querySelector('#root header.bg-white');
    if (!header) return;
    var row = header.querySelector(':scope > div:first-child');
    if (row && !row.querySelector(':scope > .nd-search')) {
      var s = document.createElement('button'); s.type = 'button'; s.className = 'nd-search'; s.setAttribute('data-no-translate', '');
      s.innerHTML = SEARCH_SVG + '<span>¿Qué deseas buscar?</span>';
      s.addEventListener('click', function () { var b = document.querySelector('header button[aria-label="Search"]'); if (b) b.click(); });
      row.insertBefore(s, row.lastElementChild);
    }
    if (!header.parentNode.querySelector(':scope > .p-ann')) {
      var ann = document.createElement('a'); ann.className = 'p-ann'; ann.setAttribute('data-nd', ''); ann.href = '/bags'; ann.setAttribute('data-no-translate', '');
      ann.innerHTML = '<span><b>POR FIN ES NAVIDAD.</b> Obtén <strong>hasta 50% de descuento</strong> en bolsas de diseñador</span><small>En artículos seleccionados. Hasta agotar existencias.</small>';
      header.parentNode.insertBefore(ann, header);
    }
    if (row && !row.querySelector(':scope > .p-gold')) {
      var gl = document.createElement('div'); gl.className = 'p-gold'; row.insertBefore(gl, row.querySelector(':scope > .nd-search'));
    }
    var right = row && row.lastElementChild;
    if (right && !right.querySelector('.p-user')) {
      var u = document.createElement('a'); u.className = 'p-user'; u.setAttribute('data-nd', ''); u.href = '/orders'; u.setAttribute('aria-label', 'Mi cuenta');
      u.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#181818" stroke-width="1.4"><circle cx="12" cy="8" r="4"/><path d="M4.5 21c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></svg>';
      right.insertBefore(u, right.firstChild);
    }
    ensureFooter();
    if (!header.parentNode.querySelector(':scope > .nd-nav')) {
      var nav = document.createElement('div'); nav.className = 'nd-nav'; nav.setAttribute('data-no-translate', '');
      nav.innerHTML = '<hr class="nd-hr"><ul>' + NAV.map(function (n) { return '<li><a data-nd href="' + n[1] + '"' + (n[2] ? ' class="' + n[2] + '"' : '') + '>' + n[0] + '</a></li>'; }).join('') + '</ul>';
      header.parentNode.insertBefore(nav, header.nextSibling);
    }
  }

  var FOOT = [
    ['Compras en línea', [['Envíos', '/policies/shipping'], ['Devoluciones', '/policies/returns'], ['Rastrea tu pedido', '/track'], ['Mis pedidos', '/orders'], ['Solicitar reembolso', '/refund-request']]],
    ['Ayuda', [['Contacto', '/contact'], ['Soporte', '/support'], ['Preguntas frecuentes', '/support']]],
    ['Bolsas', [['Todas las bolsas', '/bags'], ['Chanel', '/w/b25-blk'], ['Louis Vuitton', '/w/tote-gm-bge'], ['Saint Laurent', '/w/hobo-sh'], ['Gucci', '/w/smc-bag'], ['Coach', '/w/sh-26-brn']]],
    ['Sobre nosotros', [['Términos y condiciones', '/policies/terms'], ['Aviso de privacidad', '/policies/privacy'], ['Accesibilidad', '/policies/accessibility']]]
  ];
  var ICO = {
    fb: '<path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#000" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#000" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/>',
    tt: '<path d="M16 3c.3 2.4 1.8 4 4 4.3v3.3c-1.5 0-2.9-.5-4-1.2V16a6 6 0 1 1-6-6v3.4a2.7 2.7 0 1 0 2.6 2.7V3z"/>',
    x: '<path d="M4 3h4.5l4.2 5.8L17.6 3H20l-6.2 7.2L21 21h-4.5l-4.6-6.3L6.3 21H4l6.8-7.8z"/>',
    pi: '<path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.7 2-2.7.9 0 1.4.7 1.4 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.6 2 1.7 2 2 0 3.5-2.1 3.5-5.2 0-2.7-2-4.6-4.8-4.6-3.3 0-5.2 2.5-5.2 5 0 1 .4 2 .9 2.6.1.1.1.2.1.4l-.3 1.3c0 .2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.5 0-3.7 2.7-7 7.7-7 4 0 7.2 2.9 7.2 6.7 0 4-2.5 7.2-6 7.2-1.2 0-2.3-.6-2.7-1.3l-.7 2.8c-.3 1-1 2.2-1.4 3A10 10 0 1 0 12 2z"/>',
    yt: '<path d="M22 8.2c-.2-1.6-1-2.7-2.6-2.9C16.8 5 12 5 12 5s-4.8 0-7.4.3C3 5.5 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.7 2.6 2.9C7.2 19 12 19 12 19s4.8 0 7.4-.3c1.6-.2 2.4-1.3 2.6-2.9.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8zM10 15V9l5.2 3z"/>'
  };
  function footHTML() {
    return '<div class="p-svc">' +
        '<a data-nd href="/contact"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><div><b>Atención a clientes</b><span>Resolvemos tus dudas sobre pedidos, envíos y devoluciones</span></div></a>' +
        '<a data-nd href="/track"><svg viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10"/></svg><div><b>Sigue tus pedidos</b><span><u>Aquí</u> o en mis pedidos con tu número de rastreo</span></div></a>' +
        '<a data-nd href="/policies/shipping"><svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg><div><b>Envío a todo México</b><span>Enviamos en 72 horas hábiles con número de rastreo</span></div></a>' +
        '<a data-nd href="/policies/returns"><svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6zM9 12l2 2 4-4"/></svg><div><b>Compra segura</b><span>Pago cifrado y 30 días para devoluciones</span></div></a>' +
      '</div>' +
      '<div class="p-ft">' +
        '<div class="p-ct"><p><b>ATENCIÓN A CLIENTES</b><br>Escríbenos desde nuestra página de <a data-nd href="/contact">contacto</a><br>Te respondemos por correo electrónico</p><p><b>SEGUIMIENTO DE PEDIDOS</b><br>Consulta el estado de tu envío en <a data-nd href="/track">Rastrea tu pedido</a></p></div>' +
        '<form class="p-nl"><b>OBTÉN LAS ÚLTIMAS NOTICIAS TOTALMENTE LUXBAGMX</b><ul><li>Regístrate y recibe <strong>descuentos especiales</strong>.</li><li>Las últimas <strong>tendencias</strong> y novedades.</li><li>Promociones, <strong>beneficios</strong> y lanzamientos únicos.</li></ul>' +
          '<label><input type="checkbox"> MUJER</label><label><input type="checkbox"> CHANEL</label><label><input type="checkbox"> LOUIS VUITTON</label>' +
          '<input type="email" placeholder="TU CORREO ELECTRÓNICO" aria-label="Correo electrónico" required><button type="submit">Suscribirme</button><p class="m"></p><small>Tus datos están protegidos. Conoce nuestro <a data-nd href="/policies/privacy">Aviso de Privacidad</a></small></form>' +
        '<div class="p-soc">' + ['fb', 'ig', 'tt', 'x', 'pi', 'yt'].map(function (k) { return '<span><svg viewBox="0 0 24 24">' + ICO[k] + '</svg></span>'; }).join('') + '</div>' +
        '<div class="p-acc">' + FOOT.map(function (g, i) { return '<div class="ac' + (i ? '' : ' on') + '"><button type="button"><i></i>' + g[0] + '</button><ul>' + g[1].map(function (l) { return '<li><a data-nd href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' +
        '<div class="p-bt"><a data-nd href="/policies/terms">Términos y condiciones</a><a data-nd href="/policies/privacy">Aviso de privacidad</a><a data-nd href="/policies/shipping">Políticas</a></div>' +
        '<p class="p-cp">© 2026 luxbagmx. Todos los derechos reservados.</p>' +
      '</div>';
  }
  function ensureFooter() {
    var af = document.querySelector('#root .min-h-screen > footer, #root footer:not(aside footer)');
    if (!af) return;
    var nx = af.nextElementSibling;
    if (nx && nx.classList.contains('p-foot')) return;
    var f = document.createElement('div'); f.className = 'p-foot'; f.setAttribute('data-no-translate', ''); f.innerHTML = footHTML();
    f.addEventListener('click', function (e) { var b = e.target.closest('.ac > button'); if (b) b.parentNode.classList.toggle('on'); });
    f.querySelector('.p-nl').addEventListener('submit', function (e) { e.preventDefault(); this.querySelector('.m').textContent = 'Muy pronto podrás suscribirte a nuestro boletín. ¡Gracias por tu interés!'; });
    af.parentNode.insertBefore(f, af.nextSibling);
  }

  function ensureHome(on) {
    document.body.classList.toggle('nd-home', on);
    var main = document.querySelector('#root main');
    var w = document.querySelector('.nd-homeroot');
    if (!on) { if (w) w.remove(); return; }
    if (!main) return;
    if (!w || w.nextSibling !== main) {
      if (w) w.remove();
      w = document.createElement('div'); w.className = 'nd-homeroot'; w.setAttribute('data-no-translate', ''); w.innerHTML = homeHTML(); wireHome(w);
      main.parentNode.insertBefore(w, main);
    }
  }

  /* remove brand repeated at the start of the product name (brand already shown in bold) */
  function dedupeBrand(d, b) {
    if (!b) return;
    var h = d.querySelector('a > h3'); if (!h) return;
    var tn = null;
    for (var i = 0; i < h.childNodes.length; i++) { if (h.childNodes[i].nodeType === 3 && h.childNodes[i].nodeValue.trim()) { tn = h.childNodes[i]; break; } }
    if (!tn) return;
    var v = tn.nodeValue, low = v.replace(/^\s+/, '').toLowerCase(), bl = b.toLowerCase();
    if (low.indexOf(bl + ' ') === 0 && low.length > bl.length + 1) {
      tn.nodeValue = v.replace(/^\s+/, '').slice(b.length).replace(/^[\s\u00b7\-\u2013\u2014:]+/, '');
    }
  }

  /* compare-at price overrides for the listing (must match the product page) */
  var COMPARE = { '/w/dome-bb': { price: 280, compare: 1980 } };
  function fixCompare(d) {
    var a = d.querySelector('a'); if (!a) return;
    var c = COMPARE[a.getAttribute('href')]; if (!c) return;
    var pr = d.querySelector('a > div:last-child > span:first-child');
    var lt = d.querySelector('a > div:last-child > span.line-through');
    if (!window.__lxFmt || !pr || !lt) return;
    var cp = fmt(c.compare);
    if (pr.textContent.trim() === fmt(c.price) && lt.textContent.trim() !== cp) lt.textContent = cp;
  }

  var st = { sort: 'rec', brand: 'All', price: 'all' };
  var PRICE = { all: [0, 1e12], u500: [0, 10000], m: [10000, 25000], o: [25000, 1e12] };
  function ensureList(on) {
    document.body.classList.toggle('nd-list', on);
    var main = document.querySelector('#root main');
    if (!on || !main) return;
    var s1 = main.querySelector(':scope > section:first-child');
    var grid = main.querySelector('.grid.items-stretch');
    if (!s1 || !grid) return;
    var cards = [].slice.call(grid.querySelectorAll(':scope > div.group')).filter(function (d) { var a = d.querySelector('a[href]'); var gone = a && LX_GONE[a.getAttribute('href')]; if (gone) d.style.display = 'none'; return !gone; });
    var brands = [];
    cards.forEach(function (d) {
      var b = ((d.querySelector('a > p') || {}).textContent || '').trim();
      d.dataset.ndb = b; if (b && brands.indexOf(b) < 0) brands.push(b);
      dedupeBrand(d, b);
      fixCompare(d);
      var pr = d.querySelector('a > div:last-child > span:first-child');
      d.dataset.ndp = pr ? parseFloat(pr.textContent.replace(/[^0-9.]/g, '')) || 0 : 0;
      d.classList.remove('nd-onsale');
    });
    if (!s1.querySelector('.nd-crumbs')) {
      var c = document.createElement('div'); c.className = 'nd-crumbs'; c.setAttribute('data-no-translate', '');
      c.innerHTML = '<a data-nd href="/home">Inicio</a> / <a data-nd href="/home">Mujer</a> / Bolsas';
      s1.insertBefore(c, s1.firstChild);
      var cnt = document.createElement('p'); cnt.className = 'nd-count'; cnt.setAttribute('data-no-translate', ''); s1.appendChild(cnt);
      var tiles = document.createElement('div'); tiles.className = 'nd-ltiles'; tiles.setAttribute('data-no-translate', ''); s1.appendChild(tiles);
      var tabs = document.createElement('div'); tabs.className = 'nd-tabs'; tabs.setAttribute('data-no-translate', '');
      tabs.innerHTML = [['all', 'Todas las bolsas'], ['u500', 'Menos de $10,000'], ['m', '$10,000 \u2013 $25,000'], ['o', 'M\u00e1s de $25,000']].map(function (t) { return '<button type="button" data-p="' + t[0] + '">' + t[1] + '</button>'; }).join('');
      s1.appendChild(tabs);
      var ctl = document.createElement('div'); ctl.className = 'nd-ctl'; ctl.setAttribute('data-no-translate', '');
      ctl.innerHTML = '<select class="nd-sel" data-k="sort" aria-label="Ordenar"><option value="rec">Ordenar: Destacados</option><option value="lh">Precio: menor a mayor</option><option value="hl">Precio: mayor a menor</option></select>' +
        '<select class="nd-sel" data-k="brand" aria-label="Marca"></select>' +
        '<select class="nd-sel" data-k="price" aria-label="Precio"><option value="all">Precio</option><option value="u500">Menos de $10,000</option><option value="m">$10,000 \u2013 $25,000</option><option value="o">M\u00e1s de $25,000</option></select>';
      s1.appendChild(ctl);
      s1.addEventListener('change', function (e) { var k = e.target.dataset && e.target.dataset.k; if (k) { st[k] = e.target.value; apply(); } });
      s1.addEventListener('click', function (e) {
        var t = e.target.closest('.nd-ltile'); if (t) { st.brand = st.brand === t.dataset.b ? 'All' : t.dataset.b; apply(); return; }
        var p = e.target.closest('.nd-tabs button'); if (p) { st.price = p.dataset.p; apply(); }
      });
    }
    var tilesEl = s1.querySelector('.nd-ltiles');
    if (tilesEl.dataset.k !== brands.join('|')) {
      tilesEl.dataset.k = brands.join('|');
      tilesEl.innerHTML = brands.map(function (b) {
        var ds = cards.filter(function (x) { return x.dataset.ndb === b; }); var loc = ds.filter(function (x) { var i = x.querySelector('img'); return i && /^\/assets\//.test(i.getAttribute('src')); }); var d = loc[0] || ds[0]; var img = d && d.querySelector('img');
        return '<button type="button" class="nd-ltile" data-b="' + esc(b) + '"><div class="im">' + (img ? '<img loading="lazy" src="' + esc(img.getAttribute('src')) + '" alt="">' : '') + '</div><span>' + esc(BR[b.toUpperCase()] || b) + '</span></button>';
      }).join('');
      s1.querySelector('select[data-k="brand"]').innerHTML = '<option value="All">Marca</option>' + brands.map(function (b) { return '<option value="' + esc(b) + '">' + esc(BR[b.toUpperCase()] || b) + '</option>'; }).join('');
    }
    function apply() {
      var n = 0, rng = PRICE[st.price];
      cards.forEach(function (d) {
        var p = Number(d.dataset.ndp);
        var show = (st.brand === 'All' || d.dataset.ndb === st.brand) && p >= rng[0] && p < rng[1];
        d.classList.toggle('nd-hide', !show); if (show) n++;
        d.style.order = st.sort === 'rec' ? '' : String(Math.round((st.sort === 'lh' ? 1 : -1) * p * 100));
      });
      [].forEach.call(s1.querySelectorAll('.nd-ltile'), function (t) { t.classList.toggle('on', t.dataset.b === st.brand); });
      [].forEach.call(s1.querySelectorAll('.nd-tabs button'), function (t) { t.classList.toggle('on', t.dataset.p === st.price); });
      s1.querySelector('select[data-k="sort"]').value = st.sort;
      s1.querySelector('select[data-k="brand"]').value = st.brand;
      s1.querySelector('select[data-k="price"]').value = st.price;
      s1.querySelector('.nd-count').textContent = n + (n === 1 ? ' art\u00edculo' : ' art\u00edculos');
    }
    apply();
  }

  function fixTitle() {
    var t = document.title;
    var f = lxName(t.replace(/Harrods|Panthari|NORDSTROM|Nordstrom/g, 'luxbagmx'));
    if (f !== t) document.title = f;
  }

  function fixBrandText() {
    var f = document.querySelector('#root footer'); if (!f) return;
    var w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { if (/Harrods|Panthari|Nordstrom|NORDSTROM/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/Harrods|Panthari|Nordstrom|NORDSTROM/g, 'luxbagmx'); }
  }

  /* ===== produtos removidos da loja (menos de US$200) ===== */
  var LX_GONE = { '/w/sig-cross': '/bags', '/w/sh-20': '/w/sh-26-brn', '/co-tb-20': '/w/sh-26-brn' };
  var LX_GONE_NAMES = /Mini Signature Canvas Crossbody|Tabby Shoulder 20|Mini Rowan Crossbody|Bolsa cruzada mini de lona Signature|Tabby de hombro 20/i;
  function lxRemove() {
    var to = LX_GONE[lxPath()];
    if (to) { history.replaceState(null, '', to); window.dispatchEvent(new PopStateEvent('popstate', { state: null })); return; }
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if (!LX_GONE[a.getAttribute('href')]) return;
      if (!a.querySelector('img') && !/[$£€]\s?\d/.test(a.textContent)) return;
      var c = a.closest('div.group, li, .nd-card, .p-card, .p-tile') || a;
      if (c.style.display !== 'none') c.style.display = 'none';
    });
    [].forEach.call(document.querySelectorAll('aside button[aria-label]'), function (b) {
      if (!LX_GONE_NAMES.test(b.getAttribute('aria-label') || '') || !/^Add /.test(b.getAttribute('aria-label'))) return;
      var sc = document.getElementById('luxury-upsell-scroll'), c = b;
      if (sc && sc.contains(b)) { while (c.parentElement && c.parentElement !== sc) c = c.parentElement; }
      else c = b.closest('div') || b;
      if (c.style.display !== 'none') c.style.display = 'none';
    });
  }


  /* ===== checkout nativo xpag (SPEI / OXXO) ===== */
  var LXP = { cfg: null };
  fetch('/api/xpag/config').then(function (r) { return r.json(); }).then(function (c) { LXP.cfg = c; }).catch(function () { LXP.cfg = { enabled: false }; });
  var ESTADOS = ['Aguascalientes','Baja California','Baja California Sur','Campeche','Chiapas','Chihuahua','Ciudad de México','Coahuila','Colima','Durango','Estado de México','Guanajuato','Guerrero','Hidalgo','Jalisco','Michoacán','Morelos','Nayarit','Nuevo León','Oaxaca','Puebla','Querétaro','Quintana Roo','San Luis Potosí','Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala','Veracruz','Yucatán','Zacatecas'];
  function mx(v) { return window.__lxFmt ? window.__lxFmt.length && false : null; }
  function fmtMx(v) { return '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function goPath(p) { history.pushState(null, '', p); window.dispatchEvent(new PopStateEvent('popstate', { state: null })); }
  function lxPx(name, cart) {
    try {
      if (!window.__lxTrack || !cart) return;
      var ids = cart.items.map(function (i) { return String(i.key || '').replace(/-kit$/, ''); });
      window.__lxTrack(name, { value: Math.round(cart.total * 100) / 100, currency: 'MXN', num_items: cart.items.reduce(function (a, i) { return a + (i.qty || 1); }, 0), content_ids: ids, content_type: 'product' });
    } catch (e) {}
  }
  function lxPurchase(r, cart) {
    try {
      var id = r && r.external_id; if (!id || !cart) return;
      if (localStorage.getItem('lx_px_p_' + id)) return; localStorage.setItem('lx_px_p_' + id, '1');
      var px = []; try { px = (JSON.parse(sessionStorage.getItem('active-pixels-v1') || '{}').list) || []; } catch (e) {}
      var ids = cart.items.map(function (i) { return String(i.key || '').replace(/-kit$/, ''); });
      var data = { value: Math.round(cart.total * 100) / 100, currency: 'MXN', content_ids: ids, content_type: 'product', num_items: cart.items.length, order_id: id };
      px.forEach(function (p) {
        if (p.platform === 'facebook' && window.fbq) window.fbq('trackSingle', p.pixel_id, 'Purchase', data, { eventID: id });
        if (p.platform === 'tiktok' && window.ttq) { var t = window.ttq.instance ? window.ttq.instance(p.pixel_id) : window.ttq; t.track('CompletePayment', data, { event_id: id }); }
      });
    } catch (e) {}
  }
  function payBadges(sm) {
    return '<div class="lx-pb' + (sm ? ' sm' : '') + '" data-no-translate><span>Pago 100% seguro con</span><img src="/assets/mx/spei.png" alt="SPEI" loading="lazy"><img src="/assets/mx/oxxo.png" alt="OXXO" loading="lazy"></div>';
  }
  function badgeAfter(btn, sm) {
    if (btn.nextElementSibling && btn.nextElementSibling.classList && btn.nextElementSibling.classList.contains('lx-pb')) return;
    if (btn.parentElement && btn.parentElement.querySelector(':scope > .lx-pb')) return;
    var d = document.createElement('div'); d.innerHTML = payBadges(sm);
    btn.insertAdjacentElement('afterend', d.firstChild);
  }
  function fixWhopPrice() {
    var m = lxPath().match(/^\/w\/([a-z0-9-]+)$/i);
    if (!m) return;
    var e = by('/w/' + m[1]); if (!e || !e.mx) return;
    var main = document.querySelector('main') || document.getElementById('root') || document.body;
    var want = fmtMx(e.mx);
    [].forEach.call(main.querySelectorAll('span'), function (sp) {
      if (sp.children.length) return;
      var cl = sp.className || '';
      if (cl.indexOf('text-3xl') < 0 || cl.indexOf('font-semibold') < 0) return;
      if (cl.indexOf('line-through') >= 0) return;
      if (sp.textContent.trim() !== want) sp.textContent = want;
    });
  }
  var logoChecked = false;
  function ensureLogo() {
    if (logoChecked) return; logoChecked = true;
    try {
      fetch('/api/store-logo?store=luxbagmx', { redirect: 'manual', cache: 'no-store' }).then(function (r) {
        if (r && r.status === 200) {
          var url = '/api/store-logo?store=luxbagmx';
          var st = document.createElement('style'); st.setAttribute('data-lx-logo', '');
          st.textContent = 'html body #root header.bg-white a.absolute[href="/home"]::after{background:url(' + url + ') no-repeat center/contain!important}html body .lp-logo{background:url(' + url + ') no-repeat left center/contain!important}';
          document.head.appendChild(st);
        }
      }).catch(function () {});
    } catch (e) {}
  }
  function ensurePayBadges() {
    [].forEach.call(document.querySelectorAll('button'), function (b) {
      if (b.closest('#lx-pay') || b.querySelector('.lx-pb')) return;
      var t = (b.textContent || '').trim().toLowerCase();
      var pth = lxPath();
      var inList = pth === '/bags' || pth === '/' || pth === '/home' || b.closest('.grid, .p-grid, .nd-card, div.group');
      if ((t.indexOf('agregar a la bolsa') >= 0 || t.indexOf('add to bag') >= 0) && !inList) badgeAfter(b, false);
      else if (t.indexOf('pago seguro') >= 0 || t.indexOf('secure checkout') >= 0) badgeAfter(b, true);
    });
  }
  window.__lxPay = function (cart) {
    if (!LXP.cfg || !LXP.cfg.enabled || cart.currency !== 'MXN' || !cart.items || !cart.items.length) return false;
    var items = cart.items.slice();
    try {
      [].slice.call(document.querySelectorAll('li')).forEach(function (li) {
        var tx = li.textContent || '';
        if (tx.indexOf('REGALO') < 0 && tx.indexOf('Regalo') < 0) return;
        if (tx.toUpperCase().indexOf('GRATIS') < 0) return;
        if (items.some(function (x) { return x.free; })) return;
        var img = li.querySelector('img');
        var nm = tx.replace(/REGALO/ig, '').replace(/GRATIS/ig, '').replace(/[0-9]+\s*$/, '').replace(/\s+/g, ' ').trim() || 'Aretes de regalo';
        items.push({ key: 'gift-earrings', name: nm.slice(0, 60), image: img ? img.getAttribute('src') : '', qty: 1, usd: 0, unit: 0, free: true });
      });
    } catch (e) {}
    lsSet('lx_pay_cart', { items: items, total: Math.round(cart.total * 100) / 100, at: Date.now() });
    lxPx('InitiateCheckout', cart);
    try { cart.close(); } catch (e) {}
    goPath('/pago'); return true;
  };
  function payPage() {
    var cart = lsGet('lx_pay_cart'), last = lsGet('lx_pay_last');
    try { if (cart && cart.items && cart.items.length) { var __cfix = { 'chanel-25-mini-white': 4900, 'chanel-25-mini-white-kit': 4900, 'chanel-25-mini-silver': 4900, 'chanel-25-mini-silver-kit': 4900, 'chanel-25-mini-burgundy': 4900, 'chanel-25-mini-burgundy-kit': 4900 }; var __t = +cart.total || 0; cart.items.forEach(function (it) { if (__cfix[it.key] != null && !it.free) { var o = +it.unit || 0; __t += (__cfix[it.key] - o) * (it.qty || 1); it.unit = __cfix[it.key]; } }); cart.total = Math.round(__t * 100) / 100; } } catch (e) {}
    var w = document.createElement('div'); w.id = 'lx-pay'; w.setAttribute('data-no-translate', '');
    if (last && last.ok && (!cart || last.cart_at === cart.at)) { w.innerHTML = shell(instrHTML(last)); wireInstr(w, last); return w; }
    if (!cart || !cart.items || !cart.items.length) { w.innerHTML = shell('<div class="lp-empty"><h2>Tu bolsa está vacía</h2><a data-nd href="/bags" class="lp-btn">Ver bolsas</a></div>'); return w; }
    var oxxo = cart.total >= 10 && cart.total <= 10000;
    var items = cart.items.map(function (i) { return '<li><div class="im"><img src="' + esc(i.image || '') + '" alt=""></div><div class="tx"><b>' + esc(lxName(i.name || '')) + '</b><small>Cantidad: ' + i.qty + '</small></div><span>' + (i.free ? 'GRATIS' : fmtMx(i.unit * i.qty)) + '</span></li>'; }).join('');
    var f = function (n, l, t, extra) { return '<label class="lp-f"><span>' + l + '</span><input name="' + n + '" type="' + (t || 'text') + '" ' + (extra || 'required') + '></label>'; };
    w.innerHTML = shell(
      '<div class="lp-sum"><button type="button" class="lp-tg">Resumen del pedido <b>' + fmtMx(cart.total) + '</b></button><ul>' + items + '</ul>' +
      '<div class="lp-tot"><p><span>Subtotal</span><span>' + fmtMx(cart.total) + '</span></p><p><span>Envío</span><span>Gratis</span></p><p class="t"><span>Total</span><span>' + fmtMx(cart.total) + ' MXN</span></p></div></div>' +
      '<form class="lp-form" novalidate><h3>Contacto</h3>' + f('name', 'Nombre completo') + f('email', 'Correo electrónico', 'email') + f('phone', 'Teléfono (10 dígitos)', 'tel') +
      '<h3>Dirección de envío</h3>' + f('street', 'Calle y número') + f('colonia', 'Colonia') +
      '<div class="lp-2">' + f('cp', 'Código postal', 'text', 'required inputmode="numeric" maxlength="5"') + f('city', 'Ciudad o municipio') + '</div>' +
      '<label class="lp-f"><span>Estado</span><select name="state" required><option value="">Selecciona tu estado</option>' + ESTADOS.map(function (e) { return '<option>' + e + '</option>'; }).join('') + '</select></label>' +
      f('notes', 'Referencias para la entrega (opcional)', 'text', '') +
      '<h3>Método de envío</h3>' +
      '<label class="lp-m"><input type="radio" name="shipping" value="local-mx" checked><span class="lp-mi" aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;font-size:20px">🚚</span><div><b>Entrega Local México — Envío Express</b><small>Enviamos desde nuestro almacén en México · 24 a 72 h hábiles · <b>Gratis</b></small></div></label>' +
      '<h3>Método de pago</h3>' +
      '<label class="lp-m"><input type="radio" name="method" value="SPEI" checked><img class="lp-mi" src="/assets/mx/spei.png" alt="SPEI"><div><b>Transferencia SPEI</b><small>Paga desde la app o banca en línea de tu banco. Confirmación en minutos.</small></div></label>' +
      '<label class="lp-m' + (oxxo ? '' : ' off') + '"><input type="radio" name="method" value="OXXO"' + (oxxo ? '' : ' disabled') + '><img class="lp-mi" src="/assets/mx/oxxo.png" alt="OXXO"><div><b>Efectivo en OXXO</b><small>' + (oxxo ? 'Paga en cualquier tienda OXXO con tu referencia. Confirmación de 1 a 2 días.' : 'Disponible para compras de hasta $10,000 MXN.') + '</small></div></label>' +
      '<p class="lp-err"></p><button type="submit" class="lp-btn">Pagar ' + fmtMx(cart.total) + ' MXN</button>' + payBadges(true) +
      '<p class="lp-safe">Pago procesado de forma segura. Al continuar aceptas nuestros <a data-nd href="/policies/terms">Términos y condiciones</a> y el <a data-nd href="/policies/privacy">Aviso de privacidad</a>.</p></form>');
    w.querySelector('.lp-tg').addEventListener('click', function () { w.querySelector('.lp-sum').classList.toggle('open'); });
    var form = w.querySelector('.lp-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = {}; [].forEach.call(form.elements, function (el) { if (el.name && el.type !== 'radio') d[el.name] = el.value.trim(); });
      var m = (form.querySelector('input[name=method]:checked') || {}).value || 'SPEI';
      var err = form.querySelector('.lp-err'), bad = [];
      if (d.name.length < 3) bad.push('nombre'); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) bad.push('correo');
      if (d.phone.replace(/\D/g, '').length < 10) bad.push('teléfono'); if (d.street.length < 3) bad.push('calle');
      if (d.colonia.length < 2) bad.push('colonia'); if (!/^\d{5}$/.test(d.cp)) bad.push('código postal'); if (d.city.length < 2) bad.push('ciudad'); if (!d.state) bad.push('estado');
      if (bad.length) { err.textContent = 'Revisa: ' + bad.join(', ') + '.'; return; }
      err.textContent = ''; var btn = form.querySelector('.lp-btn'); btn.disabled = true; btn.textContent = 'Generando tu pago…';
      fetch('/api/xpag/charge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: (function () { var out = cart.items.map(function (i) { return { key: i.key, name: i.name, qty: i.qty, image: i.image }; }); var pats = [['louis vuitton alma bb', '/assets/lv-gift/lv-earrings.webp'], ['louis-vuitton-alma-bb', '/assets/lv-gift/lv-earrings.webp'], ['chanel 25 mini', '/assets/lv-gift/ch-earrings.png'], ['chanel-25-mini', '/assets/lv-gift/ch-earrings.png'], ['mini bag 25', '/assets/lv-gift/ch-earrings.png']]; var giftImg = ''; for (var k = 0; k < out.length && !giftImg; k++) { var ss = ((out[k].key || '') + ' ' + (out[k].name || '')).toLowerCase(); for (var j = 0; j < pats.length; j++) { if (ss.indexOf(pats[j][0]) !== -1) { giftImg = pats[j][1]; break; } } } if (giftImg && !out.some(function (x) { return x.key === 'gift-earrings'; })) { out.push({ key: 'gift-earrings', name: 'Aretes de regalo', qty: 1, image: giftImg }); } return out; })(), total: cart.total, method: m, customer: d }) })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (!r.ok) throw new Error(r.error || 'No pudimos generar el pago.');
          r.cart_at = cart.at; r.email = d.email; r.created = Date.now(); lsSet('lx_pay_last', r);
          lxPx('AddPaymentInfo', cart);
          lxPurchase(r, cart);
          w.innerHTML = shell(instrHTML(r)); wireInstr(w, r); window.scrollTo(0, 0);
        })
        .catch(function (x) { err.textContent = x.message || 'No pudimos generar el pago.'; btn.disabled = false; btn.textContent = 'Pagar ' + fmtMx(cart.total) + ' MXN'; });
    });
    return w;
  }
  function shell(inner) {
    return '<div class="lp-hd"><a data-nd href="/home" class="lp-logo" aria-label="luxbagmx"></a><span>Compra segura</span></div><div class="lp-bd">' + inner + '</div>';
  }
  function speiHelp(amt) {
    return '<details class="lp-help"><summary>¿Cómo pago por transferencia SPEI?</summary><div class="lp-help-bd">' +
      '<ol>' +
      '<li>Abre la app de tu banco e inicia sesión.</li>' +
      '<li>Entra en <b>Transferir</b> &rarr; <b>A otros bancos (SPEI)</b>.</li>' +
      '<li>Agrega una cuenta nueva con la <b>CLABE</b> de arriba (18 dígitos). El banco y el beneficiario se completan solos.</li>' +
      '<li>Escribe el <b>monto exacto</b>: ' + amt + '.</li>' +
      '<li>Confirma con tu token o NIP. El pago llega en segundos y verás el estado actualizado aquí.</li>' +
      '</ol>' +
      '<p class="lp-help-h">Dónde encontrarlo en tu banco</p>' +
      '<ul class="lp-help-banks">' +
      '<li><b>BBVA:</b> Transferir &rarr; Otros bancos</li>' +
      '<li><b>Citibanamex:</b> Transferir &rarr; A otras cuentas (SPEI)</li>' +
      '<li><b>Santander:</b> Transferencias &rarr; A otros bancos (SPEI)</li>' +
      '<li><b>Banorte:</b> Transferir &rarr; Otros bancos</li>' +
      '<li><b>HSBC:</b> Transferencias &rarr; A otro banco (SPEI)</li>' +
      '<li><b>Nu, Mercado Pago, Spin:</b> Enviar &rarr; A otro banco (CLABE)</li>' +
      '</ul>' +
      '<p class="lp-help-note">¿Tu banco no está en la lista? Busca la opción “transferir a otro banco” o “SPEI” y usa la CLABE de arriba.</p>' +
      '</div></details>';
  }
  function vigencia(r) {
    var base = r.created ? new Date(r.created) : new Date();
    var ms = r.method === 'OXXO' ? 12 * 864e5 : 24 * 36e5;
    var d = new Date(base.getTime() + ms);
    try { return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }) + ' a las ' + d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return d.toLocaleString('es-MX'); }
  }
  function instrHTML(r) {
    var amt = fmtMx(r.amount) + ' MXN', body;
    if (r.method === 'OXXO') {
      body = '<p class="lp-lead">Paga <b>' + amt + '</b> en efectivo en cualquier tienda OXXO con esta referencia. El cajero cobrará una comisión adicional.</p>' +
        (r.barcode ? '<div class="lp-bar"><img src="' + esc(r.barcode) + '" alt="" onerror="this.parentNode.style.display=\'none\'"></div>' : '') +
        '<dl><dt>Referencia</dt><dd class="cp big">' + esc(r.reference || '') + '</dd><dt>Monto exacto</dt><dd>' + amt + '</dd><dt>Vence</dt><dd>' + vigencia(r) + '</dd></dl>' + '<a class="lp-oxxo-map" href="https://www.google.com/maps/search/?api=1&query=OXXO" target="_blank" rel="noopener">Encuentra un OXXO cerca de ti</a>';
    } else {
      body = '<p class="lp-lead">Transfiere exactamente <b>' + amt + '</b> desde la app o banca en línea de tu banco a esta CLABE:</p>' +
        '<dl><dt>CLABE</dt><dd class="cp big">' + esc(r.clabe || '') + '</dd>' + (r.bank_name ? '<dt>Banco</dt><dd>' + esc(r.bank_name) + '</dd>' : '') + (r.beneficiary ? '<dt>Beneficiario</dt><dd>' + esc(r.beneficiary) + '</dd>' : '') +
        (r.reference ? '<dt>Referencia</dt><dd class="cp">' + esc(r.reference) + '</dd>' : '') + '<dt>Monto exacto</dt><dd>' + amt + '</dd><dt>Vence</dt><dd>' + vigencia(r) + '</dd></dl>' + speiHelp(amt);
    }
    return '<div class="lp-ins"><h2>Pedido ' + esc(r.external_id) + '</h2>' + body +
      '<div class="lp-st"><i></i><span>Esperando tu pago…</span></div>' +
      '<p class="lp-note">Mantén esta página abierta o vuelve más tarde: se actualizará cuando recibamos tu pago.</p>' +
      (r.sandbox ? '<button type="button" class="lp-sim">Simular pago (modo de prueba)</button>' : '') + '</div>';
  }
  function wireInstr(w, r) {
    [].forEach.call(w.querySelectorAll('.cp'), function (el) { el.addEventListener('click', function () { try { navigator.clipboard.writeText(el.textContent.trim()); el.classList.add('ok'); setTimeout(function () { el.classList.remove('ok'); }, 1200); } catch (e) {} }); });
    var st = w.querySelector('.lp-st');
    function done(s) {
      if (s === 'confirmed') { st.className = 'lp-st ok'; st.innerHTML = '<i></i><span>¡Pago recibido! Tu pedido está confirmado.</span>'; w.querySelector('.lp-note').textContent = 'Conserva tu número de pedido ' + (r.external_id || '') + '. Nos pondremos en contacto contigo para el envío.'; try { localStorage.removeItem('lx_pay_cart'); } catch (e) {} return true; }
      if (s === 'expired' || s === 'failed') { st.className = 'lp-st bad'; st.innerHTML = '<i></i><span>El pago venció. Vuelve a la tienda para generar uno nuevo.</span>'; try { localStorage.removeItem('lx_pay_last'); } catch (e) {} return true; }
      return false;
    }
    var t = setInterval(function () {
      if (!document.body.contains(w)) { clearInterval(t); return; }
      fetch('/api/xpag/status?tx=' + encodeURIComponent(r.transaction_id || '')).then(function (x) { return x.json(); }).then(function (x) { if (done(x.status)) clearInterval(t); }).catch(function () {});
    }, 8000);
    var sim = w.querySelector('.lp-sim');
    if (sim) sim.addEventListener('click', function () { sim.disabled = true; fetch('/api/xpag/simulate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ transaction_id: r.transaction_id, request_number: r.request_number, outcome: 'paid', result: 'paid', status: 'paid' }) }).then(function (x) { return x.json(); }).then(function (x) { sim.textContent = 'Simulado: ' + (x.ok === false ? (x.error || 'error') : 'pagado'); }); });
  }
  function ensurePay(on) {
    var cur = document.getElementById('lx-pay');
    document.body.classList.toggle('lx-paying', on);
    if (!on) { if (cur) cur.remove(); return; }
    if (cur) return;
    document.body.appendChild(payPage());
  }

  var queued = false;
  function tick() {
    queued = false;
    lxRemove();
    ensurePay(lxPath() === '/pago');
    fixTitle();
    fixBrandText();
    var p = lxPath();
    ensureChrome();
    ensureHome(p === '/' || p === '/home');
    ensureList(p === '/bags');
    refreshPrices();
    fixWhopPrice();
    ensureLogo();
    ensurePayBadges();
    lxTranslate();
  }
  setInterval(refreshPrices, 2000);
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener('popstate', schedule);
  ['pushState', 'replaceState'].forEach(function (m) { var o = history[m]; history[m] = function () { var r = o.apply(this, arguments); schedule(); return r; }; });
  schedule();
})();

/* ===== LX_FIX_4900: 25 Mini coloridas sempre 4.900 (vitrine/gaveta/produto) ===== */
(function () {
  var RE = /(\/ch-25-(wht|slv|brg))$|\/w\/b25-(wht|slv|brg)/;
  function run() {
    try {
      [].forEach.call(document.querySelectorAll('span,p,div,b,strong'), function (sp) {
        if (sp.children && sp.children.length) return;
        var t = (sp.textContent || '').trim();
        if (!/^\$\s?[0-9][0-9.,]*$/.test(t)) return;
        if (/4[,.]?900/.test(t)) return;
        var a = sp.closest ? sp.closest('a[href]') : null;
        if (!a || !RE.test(a.getAttribute('href') || '')) return;
        var lt = false; try { lt = (getComputedStyle(sp).textDecorationLine || '').indexOf('line-through') >= 0; } catch (e) {}
        var cls = ((sp.className || '') + ' ' + ((sp.parentNode && sp.parentNode.className) || '')).toString();
        if (lt || /line-through|compare|strike|through|tach/i.test(cls)) { sp.style.display = 'none'; return; }
        if (/4[,.]?900/.test(t)) return;
        sp.textContent = '$4,900.00';
      });
    } catch (e) {}
  }
  function boot() { run(); }
  if (document.readyState !== 'loading') boot(); else document.addEventListener('DOMContentLoaded', boot);
  try { new MutationObserver(function () { run(); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  var n = 0, iv = setInterval(function () { run(); if (++n > 120) clearInterval(iv); }, 400);
  window.addEventListener('popstate', run); window.addEventListener('pageshow', run);
})();
