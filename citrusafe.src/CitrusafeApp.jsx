import { useState } from "react";
import { MapPin, Camera, MessageSquare, Bell, LogIn, User, Settings } from "lucide-react";

export default function CitrusafeApp() {
	const [tab, setTab] = useState("login");
	const [role, setRole] = useState("");
	const [userData, setUserData] = useState(null);
	const [regionAlert, setRegionAlert] = useState("");
	const [pestAlert, setPestAlert] = useState("");
	const [alertasPersonalizados, setAlertasPersonalizados] = useState([]);

	const handleLogin = () => {
		const mockData = {
			nome: "João Silva",
			perfil: role === "produtor" ? "Produtor Rural" : "Técnico de Campo",
			local: role === "produtor" ? "Boquim, SE" : "Lagarto, SE",
			propriedade: role === "produtor" ? "Sítio Santa Luzia" : undefined,
			especialidade: role === "tecnico" ? "Fruticultura" : undefined,
		};
		setUserData(mockData);
		setTab("perfil");
	};

	const addCustomAlert = () => {
		if (regionAlert && pestAlert) {
			const novoAlerta = `📍 Alerta ativado para ${pestAlert} na região ${regionAlert}`;
			setAlertasPersonalizados([...alertasPersonalizados, novoAlerta]);
			setRegionAlert("");
			setPestAlert("");
		}
	};

	const tabs = [
		{ value: "login", icon: LogIn, label: "Login" },
		{ value: "perfil", icon: User, label: "Perfil" },
		{ value: "diagnostico", icon: Camera, label: "Diagnóstico" },
		{ value: "chatbot", icon: MessageSquare, label: "Chatbot" },
		{ value: "mapa", icon: MapPin, label: "Mapa" },
		{ value: "alertas", icon: Bell, label: "Alertas" },
		{ value: "config", icon: Settings, label: "Config." },
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 text-gray-800">
			{/* Header */}
			<header className="flex items-center justify-center py-5 bg-gradient-to-r from-green-800 to-green-700 text-white shadow-lg">
				<div className="w-12 h-12 mr-3 bg-amber-400 rounded-full flex items-center justify-center text-3xl shadow-md">
					🍊
				</div>
				<div>
					<h1 className="text-2xl font-bold tracking-wide">CITRUSAFE</h1>
					<p className="text-xs font-light text-amber-300">
						Sua plantação, nossa solução inteligente
					</p>
				</div>
			</header>

			<div className="max-w-md mx-auto mt-6 px-4 pb-8">
				{/* Menu de Navegação */}
				<div className="bg-white shadow-lg rounded-2xl mb-6 overflow-hidden">
					<div className="grid grid-cols-7 divide-x divide-gray-200">
						{tabs.map((item) => {
							const Icon = item.icon;
							const isActive = tab === item.value;
							return (
								<button
									key={item.value}
									onClick={() => setTab(item.value)}
									className={`flex flex-col items-center py-3 px-1 transition-all duration-200 ${
										isActive
											? "bg-amber-50 border-b-2 border-amber-500"
											: "hover:bg-gray-50"
									}`}
								>
									<Icon
										className={`w-5 h-5 mb-1 ${
											isActive ? "text-amber-500" : "text-gray-400"
										}`}
									/>
									<span
										className={`text-[9px] font-medium text-center leading-tight ${
											isActive ? "text-amber-600" : "text-gray-600"
										}`}
									>
										{item.label}
									</span>
								</button>
							);
						})}
					</div>
				</div>

				{/* Conteúdo das Abas */}
				<div className="space-y-4">
					{/* LOGIN */}
					{tab === "login" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Acesse sua conta</h2>
							</div>
							<div className="p-6">
								{!role ? (
									<div className="space-y-4">
										<p className="text-sm text-center text-gray-600 mb-4">
											Escolha seu perfil para continuar:
										</p>
										<button
											onClick={() => setRole("produtor")}
											className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
										>
											🌱 Sou Produtor
										</button>
										<button
											onClick={() => setRole("tecnico")}
											className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
										>
											👨‍🔬 Sou Técnico
										</button>
									</div>
								) : (
									<div className="space-y-3">
										<input
											type="text"
											placeholder="Nome completo"
											className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
										/>
										<input
											type="email"
											placeholder="E-mail"
											className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
										/>
										<input
											type="text"
											placeholder="CPF"
											className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
										/>
										{role === "produtor" && (
											<>
												<input
													type="text"
													placeholder="Localização da propriedade"
													className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
												/>
												<input
													type="number"
													placeholder="Área cultivada (ha)"
													className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
												/>
											</>
										)}
										{role === "tecnico" && (
											<>
												<input
													type="text"
													placeholder="Especialidade"
													className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
												/>
												<input
													type="text"
													placeholder="Disponibilidade de atendimento"
													className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
												/>
											</>
										)}
										<button
											onClick={handleLogin}
											className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg mt-2"
										>
											Entrar
										</button>
										<button
											onClick={() => setRole("")}
											className="w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl border-2 border-gray-300 transition-all duration-200"
										>
											← Voltar
										</button>
									</div>
								)}
							</div>
						</div>
					)}

					{/* PERFIL */}
					{tab === "perfil" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Meu Perfil</h2>
							</div>
							<div className="p-6">
								{userData ? (
									<div className="space-y-3">
										<div className="bg-gray-50 p-4 rounded-xl">
											<p className="text-sm mb-2">
												<span className="font-semibold text-gray-700">Nome:</span>{" "}
												<span className="text-gray-900">{userData.nome}</span>
											</p>
											<p className="text-sm mb-2">
												<span className="font-semibold text-gray-700">Perfil:</span>{" "}
												<span className="text-gray-900">{userData.perfil}</span>
											</p>
											<p className="text-sm mb-2">
												<span className="font-semibold text-gray-700">Local:</span>{" "}
												<span className="text-gray-900">{userData.local}</span>
											</p>
											{userData.propriedade && (
												<p className="text-sm mb-2">
													<span className="font-semibold text-gray-700">
														Propriedade:
													</span>{" "}
													<span className="text-gray-900">{userData.propriedade}</span>
												</p>
											)}
											{userData.especialidade && (
												<p className="text-sm">
													<span className="font-semibold text-gray-700">
														Especialidade:
													</span>{" "}
													<span className="text-gray-900">{userData.especialidade}</span>
												</p>
											)}
										</div>

										<div className="mt-6">
											<h3 className="font-bold text-amber-600 mb-3 text-lg">
												📋 Histórico de Diagnósticos
											</h3>
											<div className="space-y-2">
												<div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
													<p className="text-sm">
														✅ 10/11 - Mosca-negra-dos-citros identificada
													</p>
												</div>
												<div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
													<p className="text-sm">
														⚠️ 02/11 - Mancha marrom de alternária detectada
													</p>
												</div>
												<div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
													<p className="text-sm">
														✅ 25/10 - Ácaro-da-leprose controlado
													</p>
												</div>
											</div>
										</div>

										<button
											onClick={() => setTab("diagnostico")}
											className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg mt-4"
										>
											+ Novo Diagnóstico
										</button>
									</div>
								) : (
									<div className="text-center py-8">
										<p className="text-gray-500 mb-4">
											Faça login para visualizar seu perfil.
										</p>
										<button
											onClick={() => setTab("login")}
											className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-6 rounded-xl transition-all"
										>
											Ir para Login
										</button>
									</div>
								)}
							</div>
						</div>
					)}

					{/* DIAGNÓSTICO */}
					{tab === "diagnostico" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Diagnóstico por IA</h2>
							</div>
							<div className="p-6">
								<div className="text-center py-8">
									<div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
										<Camera className="w-12 h-12 text-amber-600" />
									</div>
									<p className="text-gray-600 mb-6 px-4">
										Envie uma foto da planta afetada para identificar possíveis pragas e
										doenças.
									</p>
									<button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center mx-auto gap-2">
										<Camera className="w-5 h-5" />
										Tirar/Enviar Foto
									</button>
									<p className="text-xs text-gray-500 mt-4">
										Formatos aceitos: JPG, PNG • Máx: 5MB
									</p>
								</div>
							</div>
						</div>
					)}

					{/* CHATBOT */}
					{tab === "chatbot" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Assistente Agrícola</h2>
							</div>
							<div className="p-6">
								<div className="bg-green-50 p-4 rounded-xl mb-4 border-l-4 border-green-600">
									<p className="text-sm">
										<span className="font-semibold text-green-800">🤖 Chatbot:</span> Olá!
										Como posso ajudar você hoje?
									</p>
								</div>
								<input
									type="text"
									placeholder="Digite sua dúvida aqui..."
									className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all mb-3"
								/>
								<button className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg">
									Enviar
								</button>
							</div>
						</div>
					)}

					{/* MAPA */}
					{tab === "mapa" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Mapa de Incidência</h2>
							</div>
							<div className="p-6">
								<div className="h-72 bg-gradient-to-br from-green-100 via-green-50 to-blue-50 rounded-xl flex flex-col items-center justify-center text-gray-600 border-4 border-dashed border-green-300">
									<MapPin className="w-16 h-16 text-green-600 mb-3" />
									<p className="font-semibold text-lg">Mapa Georreferenciado</p>
									<p className="text-sm text-gray-500">Em tempo real</p>
								</div>
							</div>
						</div>
					)}

					{/* ALERTAS */}
					{tab === "alertas" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Notificações</h2>
							</div>
							<div className="p-6">
								<div className="space-y-3">
									<div className="p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-500">
										<p className="text-sm font-medium">
											⚠️ Nova ocorrência de Mosca-negra em Lagarto
										</p>
									</div>
									<div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
										<p className="text-sm font-medium">
											🧪 Atualização EMBRAPA: novo manejo recomendado
										</p>
									</div>
									{alertasPersonalizados.map((a, i) => (
										<div
											key={i}
											className="p-4 bg-green-50 rounded-xl border-l-4 border-green-500"
										>
											<p className="text-sm font-medium">{a}</p>
										</div>
									))}
								</div>
							</div>
						</div>
					)}

					{/* CONFIGURAÇÕES */}
					{tab === "config" && (
						<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
							<div className="px-6 py-4 bg-gradient-to-r from-green-700 to-green-600">
								<h2 className="text-xl font-bold text-white">Alertas Personalizados</h2>
							</div>
							<div className="p-6">
								<p className="text-sm text-gray-600 mb-4">
									Ative alertas específicos para pragas e regiões de interesse.
								</p>
								<div className="space-y-3">
									<input
										type="text"
										placeholder="Digite a região (ex: Boquim, SE)"
										value={regionAlert}
										onChange={(e) => setRegionAlert(e.target.value)}
										className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
									/>
									<input
										type="text"
										placeholder="Digite a praga (ex: Mosca-negra-dos-citros)"
										value={pestAlert}
										onChange={(e) => setPestAlert(e.target.value)}
										className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
									/>
									<button
										onClick={addCustomAlert}
										className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
									>
										+ Adicionar Alerta
									</button>
								</div>

								<div className="mt-6">
									<h3 className="font-bold text-amber-600 mb-3">Meus Alertas</h3>
									{alertasPersonalizados.length === 0 ? (
										<p className="text-sm text-gray-500 text-center py-4">
											Nenhum alerta configurado ainda.
										</p>
									) : (
										<div className="space-y-2">
											{alertasPersonalizados.map((a, i) => (
												<div key={i} className="p-3 bg-gray-50 rounded-lg">
													<p className="text-sm">{a}</p>
												</div>
											))}
										</div>
									)}
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
