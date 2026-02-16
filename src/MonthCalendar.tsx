import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, User, FileText } from "lucide-react";

interface Appointment {
  id: string;
  time: string;
  patient: string;
  type: string;
  status: "confirmed" | "pending" | "completed";
  notes?: string;
  professional?: string;
}

interface DayData {
  date: number;
  appointments: Appointment[];
}

const MonthCalendar = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);

  // Dados de exemplo para janeiro 2026
  const monthData: { [key: number]: Appointment[] } = {
    5: [
      {
        id: "1",
        time: "09:00",
        patient: "Maria Silva",
        type: "Avaliação Neuropsicológica",
        status: "completed",
        professional: "Dr. João Santos",
        notes: "Primeira sessão de avaliação cognitiva",
      },
      {
        id: "2",
        time: "14:30",
        patient: "Carlos Souza",
        type: "Sessão de Reabilitação",
        status: "completed",
        professional: "Dra. Ana Costa",
      },
    ],
    8: [
      {
        id: "3",
        time: "10:00",
        patient: "Paula Oliveira",
        type: "Consulta de Retorno",
        status: "confirmed",
        professional: "Dr. João Santos",
        notes: "Reavaliação após 3 meses",
      },
    ],
    12: [
      {
        id: "4",
        time: "11:00",
        patient: "Ricardo Alves",
        type: "Avaliação Neuropsicológica",
        status: "confirmed",
        professional: "Dra. Ana Costa",
      },
      {
        id: "5",
        time: "15:00",
        patient: "Juliana Mendes",
        type: "Terapia Cognitiva",
        status: "pending",
        professional: "Dr. João Santos",
      },
    ],
    15: [
      {
        id: "6",
        time: "09:30",
        patient: "Fernando Lima",
        type: "Sessão de Reabilitação",
        status: "confirmed",
        professional: "Dra. Ana Costa",
        notes: "Trabalho de memória e atenção",
      },
    ],
    19: [
      {
        id: "7",
        time: "10:00",
        patient: "Beatriz Santos",
        type: "Avaliação Inicial",
        status: "pending",
        professional: "Dr. João Santos",
      },
      {
        id: "8",
        time: "13:00",
        patient: "André Costa",
        type: "Consulta de Retorno",
        status: "confirmed",
        professional: "Dra. Ana Costa",
      },
      {
        id: "9",
        time: "16:00",
        patient: "Camila Rocha",
        type: "Terapia Cognitiva",
        status: "confirmed",
        professional: "Dr. João Santos",
      },
    ],
    22: [
      {
        id: "10",
        time: "14:00",
        patient: "Lucas Ferreira",
        type: "Sessão de Reabilitação",
        status: "pending",
        professional: "Dra. Ana Costa",
      },
    ],
    26: [
      {
        id: "11",
        time: "09:00",
        patient: "Patrícia Gomes",
        type: "Avaliação Neuropsicológica",
        status: "confirmed",
        professional: "Dr. João Santos",
        notes: "Avaliação completa - 2 horas",
      },
      {
        id: "12",
        time: "15:30",
        patient: "Roberto Dias",
        type: "Consulta de Retorno",
        status: "confirmed",
        professional: "Dra. Ana Costa",
      },
    ],
    29: [
      {
        id: "13",
        time: "11:00",
        patient: "Sandra Martins",
        type: "Terapia Cognitiva",
        status: "pending",
        professional: "Dr. João Santos",
      },
    ],
  };

  const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const daysInMonth = 31;
  const firstDayOfWeek = 4; // Janeiro 2026 começa numa quinta

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-gray-400";
      case "confirmed":
        return "bg-cyan-500";
      case "pending":
        return "bg-orange-400";
      default:
        return "bg-gray-300";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Concluída";
      case "confirmed":
        return "Confirmada";
      case "pending":
        return "Pendente";
      default:
        return "";
    }
  };

  const renderCalendarDays = () => {
    const days = [];

    // Dias vazios antes do primeiro dia do mês
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(
        <div
          key={`empty-${i}`}
          className="h-24 bg-gray-50 border border-gray-200"
        ></div>,
      );
    }

    // Dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      const hasAppointments = monthData[day];
      const appointmentCount = hasAppointments ? hasAppointments.length : 0;

      days.push(
        <div
          key={day}
          onClick={() => {
            setSelectedDay(day);
            setSelectedAppointment(null);
          }}
          className={`h-24 border border-gray-200 p-2 cursor-pointer transition-all hover:bg-cyan-50 ${
            selectedDay === day ? "bg-cyan-50 ring-2 ring-cyan-500" : "bg-white"
          }`}
        >
          <div className="flex justify-between items-start">
            <span
              className={`text-sm font-medium ${selectedDay === day ? "text-cyan-600" : "text-gray-700"}`}
            >
              {day}
            </span>
            {appointmentCount > 0 && (
              <span className="bg-cyan-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {appointmentCount}
              </span>
            )}
          </div>
          {hasAppointments && (
            <div className="mt-1 space-y-1">
              {hasAppointments.slice(0, 2).map((apt) => (
                <div
                  key={apt.id}
                  className={`text-xs px-1.5 py-0.5 rounded text-white truncate ${getStatusColor(apt.status)}`}
                >
                  {apt.time} - {apt.patient}
                </div>
              ))}
              {appointmentCount > 2 && (
                <div className="text-xs text-gray-500 px-1.5">
                  +{appointmentCount - 2} mais
                </div>
              )}
            </div>
          )}
        </div>,
      );
    }

    return days;
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Calendário Principal */}
      <div
        className={`flex-1 p-6 transition-all ${selectedDay ? "mr-96" : ""}`}
      >
        <div className="bg-white rounded-lg shadow-sm h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-semibold text-gray-800">
                Janeiro 2026
              </h1>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  Hoje
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Legenda de Status */}
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                <span className="text-gray-600">Confirmada</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                <span className="text-gray-600">Pendente</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span className="text-gray-600">Concluída</span>
              </div>
            </div>
          </div>

          {/* Grid do Calendário */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-7 gap-0 mb-2">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-semibold text-gray-600 pb-2"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-0 border-t border-l border-gray-200">
              {renderCalendarDays()}
            </div>
          </div>
        </div>
      </div>

      {/* Painel Lateral - Detalhes do Dia */}
      {selectedDay && (
        <div className="fixed right-0 top-0 w-96 h-screen bg-white border-l border-gray-200 shadow-lg overflow-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedDay} de Janeiro, 2026
              </h2>
              <button
                onClick={() => {
                  setSelectedDay(null);
                  setSelectedAppointment(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {monthData[selectedDay] ? (
              <div className="space-y-3">
                {monthData[selectedDay].map((appointment) => (
                  <div
                    key={appointment.id}
                    onClick={() => setSelectedAppointment(appointment)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedAppointment?.id === appointment.id
                        ? "border-cyan-500 bg-cyan-50"
                        : "border-gray-200 hover:border-cyan-300"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-cyan-600" />
                        <span className="font-semibold text-gray-800">
                          {appointment.time}
                        </span>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full text-white ${getStatusColor(appointment.status)}`}
                      >
                        {getStatusText(appointment.status)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 mb-1">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{appointment.patient}</span>
                    </div>
                    <div className="text-sm text-gray-600 ml-6">
                      {appointment.type}
                    </div>
                    {selectedAppointment?.id === appointment.id && (
                      <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">
                            Profissional
                          </label>
                          <p className="text-sm text-gray-800 mt-1">
                            {appointment.professional}
                          </p>
                        </div>
                        {appointment.notes && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              Observações
                            </label>
                            <p className="text-sm text-gray-800 mt-1">
                              {appointment.notes}
                            </p>
                          </div>
                        )}
                        <div className="flex gap-2 mt-4">
                          <button className="flex-1 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors text-sm font-medium">
                            Editar
                          </button>
                          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">
                  Nenhuma sessão agendada para este dia
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MonthCalendar;
