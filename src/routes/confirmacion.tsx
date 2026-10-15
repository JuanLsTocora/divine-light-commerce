import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { 
  CheckCircle2, 
  Package, 
  Copy, 
  Check, 
  UploadCloud, 
  Clock, 
  AlertCircle, 
  Smartphone, 
  Building2, 
  QrCode, 
  RefreshCw, 
  FileText,
  ExternalLink,
  ShieldCheck,
  Send,
  ArrowRight,
  Eye,
  CheckCheck
} from "lucide-react";
import { formatCOP } from "@/lib/products";
import { loadOrder, type Order } from "@/lib/order";
import { Ornament } from "@/components/site/Ornament";
import { BackHome } from "@/components/site/BackHome";
import defaultProductImg from "@/assets/default-product.png";
import { API_URL } from "@/config";
import { WHATSAPP_PHONE, STORE_NAME } from "@/lib/whatsapp";

export const Route = createFileRoute("/confirmacion")({
  head: () => ({
    meta: [
      { title: "Confirmación de compra – Artículos Religiosos Getsemaní" },
      {
        name: "description",
        content: "Confirmación de tu pedido con número de orden, instrucciones de transferencia y subida de comprobante de pago.",
      },
    ],
  }),
  component: Confirmacion,
});

interface PaymentAccounts {
  nequi_titular?: string;
  nequi_numero?: string;
  nequi_qr_url?: string;
  daviplata_titular?: string;
  daviplata_numero?: string;
  daviplata_qr_url?: string;
  bancolombia_tipo?: string;
  bancolombia_numero?: string;
  bancolombia_titular?: string;
  instrucciones_pago?: string;
}

function Confirmacion() {
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);
  const [accounts, setAccounts] = useState<PaymentAccounts | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<"nequi" | "daviplata" | "bancolombia">("nequi");
  
  // Real-time payment state
  const [paymentStatus, setPaymentStatus] = useState<string>("Pendiente");
  const [comprobanteUrl, setComprobanteUrl] = useState<string>("");
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  
  // Voucher upload state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  
  // Clipboard copy state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  
  // QR Lightbox modal
  const [activeQrModal, setActiveQrModal] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. Initial Load
  useEffect(() => {
    const o = loadOrder();
    setOrder(o);
    setReady(true);

    if (o) {
      // Auto-detect payment method
      const pm = (o.paymentMethod || "").toLowerCase();
      if (pm.includes("davi")) {
        setSelectedMethod("daviplata");
      } else if (pm.includes("banco") || pm.includes("transf")) {
        setSelectedMethod("bancolombia");
      } else {
        setSelectedMethod("nequi");
      }

      // Fetch payment accounts
      fetch(`${API_URL}?action=cuentas_pago`)
        .then((r) => r.json())
        .then((res) => {
          if (res.status === "success" && res.data) {
            setAccounts(res.data);
          }
        })
        .catch(() => {});

      // Check current order status
      verificarEstadoPedido(o.number);
    }
  }, []);

  // 2. Poll for payment verification while on this page
  useEffect(() => {
    if (!order?.number) return;
    if (paymentStatus === "Pagado" || paymentStatus === "Rechazado") return;

    const interval = setInterval(() => {
      verificarEstadoPedido(order.number, false);
    }, 15000);

    return () => clearInterval(interval);
  }, [order?.number, paymentStatus]);

  const verificarEstadoPedido = async (numVenta: string, showIndicator = true) => {
    if (showIndicator) setIsCheckingStatus(true);
    try {
      const res = await fetch(`${API_URL}?action=consultar_pedido&numero=${encodeURIComponent(numVenta)}`);
      const data = await res.json();
      if (data.status === "success" && data.data) {
        if (data.data.estado_pago) {
          setPaymentStatus(data.data.estado_pago);
        }
        if (data.data.comprobante_url) {
          setComprobanteUrl(data.data.comprobante_url);
        }
      }
    } catch {
      // Ignorar errores temporales de red en el polling
    } finally {
      if (showIndicator) setIsCheckingStatus(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setUploadError(null);

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setFilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  };

  const handleUploadComprobante = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !order?.number) {
      setUploadError("Por favor selecciona una foto o archivo de tu comprobante.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      const fd = new FormData();
      fd.append("numero_venta", order.number);
      fd.append("comprobante", selectedFile);

      const res = await fetch(`${API_URL}?action=subir_comprobante`, {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (data.status === "success") {
        setUploadSuccess(true);
        setPaymentStatus("Comprobante_Enviado");
        if (data.comprobante_url) {
          setComprobanteUrl(data.comprobante_url);
        }
      } else {
        throw new Error(data.mensaje || "Error al subir comprobante");
      }
    } catch (err: any) {
      setUploadError(err.message || "Error de red al subir comprobante.");
    } finally {
      setIsUploading(false);
    }
  };

  const openWhatsAppConfirmation = () => {
    if (!order) return;
    const msg = `*${STORE_NAME}*\n` +
      `_Comprobante de Pago Pedido Web_\n\n` +
      `¡Hola! Soy *${order.name}*, realicé la compra del pedido *#${order.number}* por un valor total de *${formatCOP(order.total)}*.\n\n` +
      `Adjunto aquí mi comprobante de pago para verificación y despacho. ¡Muchas gracias! 🙏`;
    
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(msg)}`, "_blank");
  };

  if (!ready) return <div className="min-h-[50vh]" />;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <h1 className="font-serif text-4xl text-burgundy">No hay pedidos recientes</h1>
        <p className="mt-4 text-muted-foreground">Cuando completes un pedido verás aquí su confirmación y datos de pago.</p>
        <Link to="/catalogo" className="mt-8 inline-block px-8 py-3 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy transition">
          Ver catálogo
        </Link>
      </div>
    );
  }

  const isContraentrega = (order.paymentMethod || "").toLowerCase().includes("contra entrega") || 
                          (order.paymentMethod || "").toLowerCase().includes("efectivo");

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      {/* 1. HERO CABECERA */}
      <div className="text-center">
        <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-4 animate-bounce-subtle" />
        <h1 className="font-serif text-3xl sm:text-5xl text-burgundy">¡Gracias por tu compra, {order.name}!</h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          Hemos registrado tu encargo en nuestro sistema. Sigue las instrucciones a continuación para completar la confirmación de tu pago.
        </p>
        <div className="mt-5"><Ornament /></div>
      </div>

      {/* 2. BARRA DE NÚMERO DE ORDEN Y ESTADO DEL PAGO */}
      <div className="mt-8 rounded-xl border border-gold/40 bg-gradient-warm p-6 shadow-warm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-gold font-bold">Número de Pedido</p>
            <p className="font-serif text-2xl sm:text-3xl text-burgundy tracking-wide font-bold">{order.number}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Fecha: {new Date(order.date).toLocaleString("es-CO")}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-semibold">Estado del Pago</p>
            
            {paymentStatus === "Pagado" ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-sm shadow-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>¡Pago Confirmado y Aprobado!</span>
              </div>
            ) : paymentStatus === "Comprobante_Enviado" ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 text-sky-800 border border-sky-300 font-bold text-sm shadow-sm">
                <Clock className="w-5 h-5 text-sky-600 animate-spin" />
                <span>Comprobante en Verificación</span>
              </div>
            ) : paymentStatus === "Rechazado" ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-800 border border-rose-300 font-bold text-sm shadow-sm">
                <AlertCircle className="w-5 h-5 text-rose-600" />
                <span>Comprobante Rechazado</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 border border-amber-300 font-bold text-sm shadow-sm">
                <Clock className="w-5 h-5 text-amber-600" />
                <span>Pendiente de Pago</span>
              </div>
            )}

            <button 
              onClick={() => verificarEstadoPedido(order.number)}
              disabled={isCheckingStatus}
              className="text-xs text-burgundy hover:text-gold flex items-center gap-1.5 transition disabled:opacity-50 mt-1"
              title="Consultar si tu pago ya fue confirmado en el POS"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCheckingStatus ? "animate-spin" : ""}`} />
              <span>{isCheckingStatus ? "Verificando..." : "Actualizar estado"}</span>
            </button>
          </div>
        </div>

        {/* ALERTA INFORMATIVA SEGÚN ESTADO */}
        {paymentStatus === "Pagado" ? (
          <div className="mt-5 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
            <CheckCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>¡Tu pago ha sido validado exitosamente por administración!</strong>
              <p className="text-xs text-emerald-800 mt-1">Estamos empacando tus artículos para entrega inmediata. Recibirás actualizaciones en tu correo electrónico ({order.email}).</p>
            </div>
          </div>
        ) : paymentStatus === "Comprobante_Enviado" ? (
          <div className="mt-5 p-4 rounded-lg bg-sky-50 border border-sky-200 text-sky-900 text-sm flex items-start gap-3">
            <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <strong>¡Hemos recibido tu comprobante de pago!</strong>
              <p className="text-xs text-sky-800 mt-1">Nuestro equipo de Getsemaní está verificando el ingreso en la cuenta bancaria. Apenas sea aprobado, el estado cambiará automáticamente y te llegará un correo de confirmación.</p>
            </div>
          </div>
        ) : paymentStatus === "Rechazado" ? (
          <div className="mt-5 p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong>Hubo una observación con el comprobante subido.</strong>
              <p className="text-xs text-rose-800 mt-1">Por favor verifica que el monto transferido sea correcto y sube una foto nítida o comunícate con nosotros por WhatsApp para solucionarlo de inmediato.</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* 3. INSTRUCCIONES DE PAGO Y CUENTAS BANCARIAS */}
      {!isContraentrega && (
        <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card-warm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gold/20 pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-5 h-5 text-gold" />
              <h2 className="font-serif text-xl sm:text-2xl text-burgundy">Datos para Transferencia</h2>
            </div>
            <div className="flex items-center gap-2 bg-cream/80 border border-gold/30 px-3 py-1.5 rounded-lg text-sm">
              <span className="text-muted-foreground text-xs">Total exacto a transferir:</span>
              <span className="font-serif font-bold text-burgundy">{formatCOP(order.total)}</span>
              <button 
                onClick={() => copyToClipboard(order.total.toString(), "total")}
                className="text-xs text-gold hover:text-burgundy ml-1 flex items-center gap-1 font-semibold"
                title="Copiar valor"
              >
                {copiedKey === "total" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === "total" ? "¡Copiado!" : "Copiar"}</span>
              </button>
            </div>
          </div>

          {/* SELECTOR DE PESTAÑAS (NEQUI / DAVIPLATA / BANCOLOMBIA) */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <button
              onClick={() => setSelectedMethod("nequi")}
              className={`py-3 px-2 rounded-lg font-medium text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-2 transition border ${
                selectedMethod === "nequi"
                  ? "bg-burgundy text-ivory border-burgundy shadow-sm"
                  : "bg-cream text-burgundy border-border hover:border-gold/60"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Nequi</span>
            </button>

            <button
              onClick={() => setSelectedMethod("daviplata")}
              className={`py-3 px-2 rounded-lg font-medium text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-2 transition border ${
                selectedMethod === "daviplata"
                  ? "bg-burgundy text-ivory border-burgundy shadow-sm"
                  : "bg-cream text-burgundy border-border hover:border-gold/60"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Daviplata</span>
            </button>

            <button
              onClick={() => setSelectedMethod("bancolombia")}
              className={`py-3 px-2 rounded-lg font-medium text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-2 transition border ${
                selectedMethod === "bancolombia"
                  ? "bg-burgundy text-ivory border-burgundy shadow-sm"
                  : "bg-cream text-burgundy border-border hover:border-gold/60"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Bancolombia</span>
            </button>
          </div>

          {/* CONTENIDO DEL MÉTODO SELECCIONADO */}
          <div className="rounded-lg bg-cream/50 border border-gold/20 p-5">
            {selectedMethod === "nequi" && (
              <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center">
                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">Número de Cuenta Nequi:</span>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="font-serif text-2xl font-bold text-burgundy tracking-wider">
                        {accounts?.nequi_numero || "315 733 5368"}
                      </span>
                      <button
                        onClick={() => copyToClipboard(accounts?.nequi_numero || "3157335368", "nequi")}
                        className="px-3 py-1.5 rounded-full bg-cream border border-gold/40 text-xs text-burgundy hover:bg-gold hover:text-burgundy flex items-center gap-1.5 transition font-semibold"
                      >
                        {copiedKey === "nequi" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "nequi" ? "¡Copiado!" : "Copiar número"}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">Titular de la Cuenta:</span>
                    <p className="text-sm font-medium text-burgundy">
                      {accounts?.nequi_titular || "Artículos Religiosos Getsemaní"}
                    </p>
                  </div>
                </div>

                {accounts?.nequi_qr_url && (
                  <div className="text-center bg-white p-3 rounded-xl border border-gold/30 shadow-sm shrink-0">
                    <img 
                      src={accounts.nequi_qr_url} 
                      alt="Código QR Nequi" 
                      className="w-36 h-36 object-contain rounded-lg mx-auto cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setActiveQrModal(accounts.nequi_qr_url || null)}
                    />
                    <p className="text-[10px] text-muted-foreground mt-1.5 font-medium flex items-center justify-center gap-1">
                      <QrCode className="w-3 h-3 text-gold" /> Escanea desde Nequi
                    </p>
                  </div>
                )}
              </div>
            )}

            {selectedMethod === "daviplata" && (
              <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center">
                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">Número de Cuenta Daviplata:</span>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="font-serif text-2xl font-bold text-burgundy tracking-wider">
                        {accounts?.daviplata_numero || "315 733 5368"}
                      </span>
                      <button
                        onClick={() => copyToClipboard(accounts?.daviplata_numero || "3157335368", "daviplata")}
                        className="px-3 py-1.5 rounded-full bg-cream border border-gold/40 text-xs text-burgundy hover:bg-gold hover:text-burgundy flex items-center gap-1.5 transition font-semibold"
                      >
                        {copiedKey === "daviplata" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "daviplata" ? "¡Copiado!" : "Copiar número"}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">Titular de la Cuenta:</span>
                    <p className="text-sm font-medium text-burgundy">
                      {accounts?.daviplata_titular || "Artículos Religiosos Getsemaní"}
                    </p>
                  </div>
                </div>

                {accounts?.daviplata_qr_url && (
                  <div className="text-center bg-white p-3 rounded-xl border border-gold/30 shadow-sm shrink-0">
                    <img 
                      src={accounts.daviplata_qr_url} 
                      alt="Código QR Daviplata" 
                      className="w-36 h-36 object-contain rounded-lg mx-auto cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setActiveQrModal(accounts.daviplata_qr_url || null)}
                    />
                    <p className="text-[10px] text-muted-foreground mt-1.5 font-medium flex items-center justify-center gap-1">
                      <QrCode className="w-3 h-3 text-gold" /> Escanea desde Daviplata
                    </p>
                  </div>
                )}
              </div>
            )}

            {selectedMethod === "bancolombia" && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">
                      Tipo de Cuenta:
                    </span>
                    <p className="text-base font-bold text-burgundy">
                      Cuenta {accounts?.bancolombia_tipo || "de Ahorros Bancolombia"}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">
                      Número de Cuenta:
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-serif text-xl font-bold text-burgundy">
                        {accounts?.bancolombia_numero || "Consultar por WhatsApp"}
                      </span>
                      {accounts?.bancolombia_numero && (
                        <button
                          onClick={() => copyToClipboard(accounts.bancolombia_numero || "", "bancolombia")}
                          className="px-2.5 py-1 rounded-full bg-cream border border-gold/40 text-xs text-burgundy hover:bg-gold hover:text-burgundy flex items-center gap-1 transition"
                        >
                          {copiedKey === "bancolombia" ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedKey === "bancolombia" ? "¡Copiado!" : "Copiar"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold block">Titular de la Cuenta:</span>
                  <p className="text-sm font-medium text-burgundy">
                    {accounts?.bancolombia_titular || "Artículos Religiosos Getsemaní"}
                  </p>
                </div>
              </div>
            )}

            {accounts?.instrucciones_pago && (
              <div className="mt-4 pt-4 border-t border-gold/15 text-xs text-muted-foreground">
                <strong className="text-burgundy block mb-1">Nota importante:</strong>
                {accounts.instrucciones_pago}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. ZONA DE SUBIDA DE COMPROBANTE */}
      {!isContraentrega && paymentStatus !== "Pagado" && (
        <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card-warm">
          <div className="flex items-center gap-2.5 mb-4 border-b border-gold/20 pb-3">
            <UploadCloud className="w-5 h-5 text-gold" />
            <h2 className="font-serif text-xl sm:text-2xl text-burgundy">Subir Comprobante de Pago</h2>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground mb-5">
            Una vez hayas realizado la transferencia por tu aplicación bancaria, sube una foto o captura de pantalla legible del comprobante para verificar tu pago rápidamente.
          </p>

          <form onSubmit={handleUploadComprobante} className="space-y-4">
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/webp, application/pdf"
              className="hidden" 
              id="input-comprobante"
            />

            {!selectedFile ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gold/40 hover:border-gold rounded-xl p-8 text-center cursor-pointer bg-cream/40 hover:bg-cream/80 transition"
              >
                <UploadCloud className="w-12 h-12 text-gold mx-auto mb-3" />
                <p className="font-serif text-lg text-burgundy">Selecciona o arrastra tu comprobante aquí</p>
                <p className="text-xs text-muted-foreground mt-1">Formatos admitidos: JPG, PNG, WEBP o PDF (Máximo 10 MB)</p>
                <button 
                  type="button"
                  className="mt-4 px-5 py-2 rounded-full bg-cream border border-gold text-xs text-burgundy font-medium hover:bg-gold hover:text-burgundy transition"
                >
                  Examinar archivos
                </button>
              </div>
            ) : (
              <div className="border border-gold/30 rounded-xl p-4 bg-cream/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  {filePreview ? (
                    <img 
                      src={filePreview} 
                      alt="Vista previa" 
                      className="w-16 h-16 rounded-lg object-contain p-1 bg-[var(--cream)] border border-gold/30 shrink-0" 
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-burgundy/10 flex items-center justify-center shrink-0">
                      <FileText className="w-8 h-8 text-burgundy" />
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-burgundy truncate">{selectedFile.name}</p>
                    <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                    <button 
                      type="button" 
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs text-gold hover:underline mt-1 block"
                    >
                      Cambiar archivo
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isUploading}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy font-medium text-sm transition shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Subiendo comprobante...</span>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4" />
                      <span>Confirmar y Enviar Comprobante</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {uploadError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            {uploadSuccess && (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>¡Comprobante subido exitosamente!</strong>
                  <p className="text-xs text-emerald-800 mt-1">El equipo de Getsemaní ha sido notificado para la verificación de tu pago. Pronto despacharemos tu pedido.</p>
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {/* COMPROBANTE YA ADJUNTO (VISTA PREVIA) */}
      {comprobanteUrl && (
        <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-card-warm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-gold" />
              <h3 className="font-serif text-base text-burgundy">Comprobante guardado en tu orden</h3>
            </div>
            <a 
              href={comprobanteUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-gold hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Ver archivo completo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* 5. BOTÓN DIRECTO DE WHATSAPP */}
      <div className="mt-8 rounded-xl border border-emerald-300 bg-emerald-50/70 p-6 text-center shadow-sm">
        <h3 className="font-serif text-xl text-emerald-950">¿Prefieres confirmar tu comprobante por WhatsApp?</h3>
        <p className="text-xs sm:text-sm text-emerald-800 mt-1 max-w-lg mx-auto">
          También puedes enviarnos la captura de la transferencia directamente a nuestra línea oficial para atención personalizada e inmediata.
        </p>
        <button
          onClick={openWhatsAppConfirmation}
          className="mt-4 inline-flex items-center gap-2 px-8 py-3 rounded-full bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition shadow-md hover:scale-[1.02]"
        >
          <Send className="w-4 h-4" />
          <span>Enviar Comprobante por WhatsApp</span>
        </button>
      </div>

      {/* 6. RESUMEN DEL PEDIDO */}
      <div className="mt-10 rounded-xl border border-border bg-card p-6 shadow-card-warm">
        <div className="flex items-center gap-2.5 mb-5">
          <Package className="w-5 h-5 text-gold" />
          <h2 className="font-serif text-xl text-burgundy">Resumen del Pedido</h2>
        </div>

        <ul className="divide-y divide-gold/15">
          {order.lines.map((l) => (
            <li key={l.id} className="py-4 flex items-center gap-4">
              <img src={l.image || defaultProductImg} onError={(e) => { e.currentTarget.src = defaultProductImg; }} alt={l.name} className="w-16 h-16 rounded-md object-contain p-1 bg-[var(--cream)] border border-gold/20" />
              <div className="flex-1">
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold font-semibold">{l.material}</p>
                <p className="font-serif text-burgundy font-medium">{l.name}</p>
                <p className="text-xs text-muted-foreground">Cantidad: {l.qty}</p>
              </div>
              <span className="font-serif text-burgundy font-bold">{formatCOP(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-6 space-y-2.5 text-sm border-t border-gold/25 pt-5">
          <div className="flex justify-between text-muted-foreground">
            <dt>Subtotal artículos</dt>
            <dd className="text-burgundy font-medium">{formatCOP(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4 text-muted-foreground">
            <dt>Envío ({order.shippingName})</dt>
            <dd className="text-burgundy font-medium whitespace-nowrap">
              {order.shippingCost === 0 ? "Gratis" : formatCOP(order.shippingCost)}
            </dd>
          </div>
          {order.paymentMethod && (
            <div className="flex justify-between gap-4 text-muted-foreground">
              <dt>Método de pago seleccionado</dt>
              <dd className="text-burgundy font-medium">{order.paymentMethod}</dd>
            </div>
          )}
          {order.address && (
            <div className="flex justify-between gap-4 text-muted-foreground">
              <dt>Dirección de entrega</dt>
              <dd className="text-burgundy text-right font-medium">{order.address}</dd>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-4 border-t border-gold/25">
            <dt className="text-base font-bold text-burgundy">Total Facturado</dt>
            <dd className="font-serif text-2xl font-bold text-burgundy">{formatCOP(order.total)}</dd>
          </div>
        </dl>
      </div>

      {/* 7. BOTÓN SEGUIR EXPLORANDO */}
      <div className="mt-10 text-center">
        <Link 
          to="/catalogo" 
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-burgundy text-ivory hover:bg-gradient-gold hover:text-burgundy font-medium transition shadow-md"
        >
          <span>Seguir explorando el catálogo</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* MODAL ZOOM CÓDIGO QR */}
      {activeQrModal && (
        <div 
          onClick={() => setActiveQrModal(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl border border-gold/40 animate-fade-in"
          >
            <h4 className="font-serif text-xl text-burgundy mb-2">Escanea el código QR</h4>
            <p className="text-xs text-muted-foreground mb-4">Abre la cámara o app bancaria y enfoca este código para transferir.</p>
            <img 
              src={activeQrModal} 
              alt="QR ampliado" 
              className="w-64 h-64 mx-auto object-contain rounded-xl border border-gray-100 shadow-inner" 
            />
            <button
              onClick={() => setActiveQrModal(null)}
              className="mt-5 w-full py-2.5 rounded-full bg-burgundy text-ivory font-medium text-xs hover:bg-burgundy/90 transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <BackHome />
    </div>
  );
}
