-- Seed DEMO: agencia NÓMADA + 14 vehículos. Correr DESPUÉS de 0001_init_catalogo.sql.
-- Las fotos NO se guardan acá: el front las genera (imagin) desde marca/modelo/año.

insert into public.agencias (id, slug, nombre, tagline, logo_texto, colores, whatsapp, email, direccion, ciudad, horario, redes, financiacion, anios_experiencia, autos_vendidos)
values (
  'a0000000-0000-4000-8000-000000000001', 'nomada-autos', 'NÓMADA Autos', 'Tu próximo auto, sin vueltas.', 'NÓMADA',
  '{"brand":"#4f7cff","brandForeground":"#ffffff","accent":"#f5b740"}'::jsonb,
  '5493510000000', 'hola@nomada-autos.com', 'Av. Colón 1500', 'Córdoba, Argentina', 'Lun a Vie 9 a 19 hs · Sáb 9 a 13 hs',
  '{"instagram":"https://instagram.com/nomada.autos","facebook":"https://facebook.com/nomada.autos"}'::jsonb,
  '[{"id":"prendario","nombre":"Crédito prendario","entidad":"Banco / Financiera","cuotas":[12,24,36,48,60],"tasa_anual":0.59,"anticipo_min_pct":0.3},{"id":"plan-agencia","nombre":"Plan Agencia","entidad":"NÓMADA Autos","cuotas":[6,12,18,24],"tasa_anual":0.45,"anticipo_min_pct":0.4}]'::jsonb,
  12, 3200
) on conflict (id) do nothing;

insert into public.vehiculos (agencia_id, slug, marca, modelo, version, anio, tipo, tipo_operacion, estado, kilometraje, combustible, caja, traccion, color, puertas, potencia_hp, cilindrada, precio, moneda, acepta_permuta, estado_general, destacado, descripcion, ubicacion)
values
('a0000000-0000-4000-8000-000000000001','toyota-corolla-xei-2021','Toyota','Corolla','2.0 XEI CVT',2021,'sedan','venta','publicado',52000,'nafta','cvt','4x2','Gris plata',4,170,'2.0',32000000,'ARS',true,'excelente',true,'Corolla XEI CVT impecable, único dueño y service oficial. Toyota Safety Sense.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-amarok-v6-2020','Volkswagen','Amarok','3.0 V6 Highline 4x4 AT',2020,'pickup','venta','publicado',98000,'diesel','automatica','4x4','Plata',4,258,'3.0 V6',58000000,'ARS',true,'muy_bueno',true,'La reina de las pickups. V6 258 cv, cuero, full. Motor a toda prueba.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-gol-trend-2019','Volkswagen','Gol Trend','1.6 Comfortline',2019,'hatchback','venta','publicado',64000,'nafta','manual','4x2','Blanco',5,101,'1.6',14500000,'ARS',true,'muy_bueno',true,'El líder de los usados. Bajo consumo y repuestos en todos lados.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-gol-power-2013','Volkswagen','Gol Power','1.6 Power',2013,'hatchback','venta','publicado',128000,'nafta','manual','4x2','Gris',5,101,'1.6',9800000,'ARS',true,'bueno',false,'Gol Power económico y noble. Mantenimiento barato, anda siempre.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','fiat-cronos-drive-2022','Fiat','Cronos','1.3 Drive',2022,'sedan','venta','publicado',38000,'nafta','manual','4x2','Gris',4,99,'1.3',19500000,'ARS',true,'excelente',true,'Cronos Drive con pocos km, economía total y baúl enorme.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','fiat-argo-drive-2021','Fiat','Argo','1.3 Drive',2021,'hatchback','venta','publicado',47000,'nafta','manual','4x2','Rojo',5,99,'1.3',17500000,'ARS',true,'muy_bueno',false,'Argo Drive ágil y moderno, pantalla táctil y bajo consumo.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-t-cross-comfortline-2021','Volkswagen','T-Cross','1.6 Comfortline AT',2021,'suv','venta','publicado',49000,'nafta','automatica','4x2','Blanco',5,110,'1.6',29000000,'ARS',true,'excelente',true,'El SUV que todos quieren. Automática, espaciosa y full.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','toyota-corolla-cross-xei-2022','Toyota','Corolla Cross','2.0 XEI CVT',2022,'suv','venta','publicado',41000,'nafta','cvt','4x2','Gris oscuro',5,170,'2.0',42000000,'ARS',true,'excelente',true,'Corolla Cross XEI, el SUV de la confiabilidad Toyota. Amplio y seguro.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-vento-2018','Volkswagen','Vento','2.0 TSI Highline',2018,'sedan','venta','publicado',79000,'nafta','automatica','4x2','Negro',4,211,'2.0 TSI',23000000,'ARS',true,'muy_bueno',false,'Vento Highline TSI, sedán premium, cuero y techo.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','chevrolet-cruze-premier-2020','Chevrolet','Cruze','1.4 Turbo Premier AT',2020,'sedan','venta','publicado',67000,'nafta','automatica','4x2','Gris grafito',4,153,'1.4 Turbo',26000000,'ARS',true,'muy_bueno',false,'Cruze Premier full, Wi-Fi a bordo y cuero. Sedán amplio.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','honda-civic-ex-2018','Honda','Civic','2.0 EX CVT',2018,'sedan','venta','publicado',88000,'nafta','cvt','4x2','Blanco',4,155,'2.0',27000000,'ARS',true,'muy_bueno',false,'Civic EX, diseño deportivo y confiabilidad Honda. Full equipo.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-golf-highline-2018','Volkswagen','Golf','1.4 TSI Highline DSG',2018,'hatchback','venta','publicado',84000,'nafta','automatica','4x2','Gris',5,150,'1.4 TSI',26500000,'ARS',true,'muy_bueno',true,'Golf Highline TSI DSG, el hatch premium alemán.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','renault-megane-2017','Renault','Mégane','1.6 Privilège',2017,'sedan','consignacion','publicado',95000,'nafta','manual','4x2','Gris',4,110,'1.6',15500000,'ARS',false,'bueno',false,'Mégane Privilège cómodo y amplio. Papeles al día.','Córdoba Capital'),
('a0000000-0000-4000-8000-000000000001','volkswagen-bora-2012','Volkswagen','Bora','2.0 Trendline',2012,'sedan','venta','reservado',142000,'nafta','manual','4x2','Negro',4,115,'2.0',14000000,'ARS',true,'bueno',false,'El clásico Bora, indestructible y elegante.','Córdoba Capital')
on conflict (agencia_id, slug) do nothing;

-- Equipamiento + estado legal comunes (demo)
update public.vehiculos
set equipamiento = '{"aire_acondicionado":true,"abs":true,"airbags":true,"bluetooth":true,"pantalla_multimedia":true,"camara_retroceso":true,"llantas_aleacion":true}'::jsonb,
    legal = '{"titulo_al_dia":true,"verificacion_policial":true,"deuda_patentes":false,"apto_credito":true,"unico_dueno":true,"service_oficial":true}'::jsonb
where agencia_id = 'a0000000-0000-4000-8000-000000000001';
