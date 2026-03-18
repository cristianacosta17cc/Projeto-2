<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

// Dados do servidor remoto que configurámos antes
$host = '192.168.1.114'; 
$user = 'user'; // Altere se necessário
$pass = 'Password1!';
$dbname = 'website';

// Tenta a ligação
$conn = new mysqli($host, $user, $pass, $dbname);

// Criar conexão
$conn = new mysqli($host, $user, $pass, $dbname);

// Verificar conexão
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Função para obter todas as tarefas
function getTarefas($conn) {
    $sql = "SELECT * FROM website.tarefas;";
    $result = $conn->query($sql);

    $tarefas = [];
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            $tarefas[] = $row;
        }
    }
    return $tarefas;
}

// Função para adicionar tarefa
function addTarefa($conn, $titulo, $descricao, $estado) {
    $stmt = $conn->prepare("INSERT INTO tarefas (idTarefa, descricao, estado) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $titulo, $descricao, $estado);

    if ($stmt->execute()) {
        return ["success" => true, "id" => $conn->insert_id];
    } else {
        return ["success" => false, "error" => $stmt->error];
    }
}

// Função para atualizar estado da tarefa
function updateTarefa($conn, $id, $estado) {
    $stmt = $conn->prepare("UPDATE tarefas SET estado = ? WHERE idTarefa = ?");
    $stmt->bind_param("si", $estado, $id);

    if ($stmt->execute()) {
        return ["success" => true];
    } else {
        return ["success" => false, "error" => $stmt->error];
    }
}

// Função para remover tarefa
function deleteTarefa($conn, $id) {
    $stmt = $conn->prepare("DELETE FROM tarefas WHERE idTarefa = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        return ["success" => true];
    } else {
        return ["success" => false, "error" => $stmt->error];
    }
}

// Roteamento das requisições
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $tarefas = getTarefas($conn);
        echo json_encode($tarefas);
        break;

    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);

        if (isset($data['action'])) {
            switch ($data['action']) {
                case 'add':
                    $result = addTarefa($conn, $data['titulo'], $data['descricao'], $data['estado']);
                    echo json_encode($result);
                    break;

                case 'update':
                    $result = updateTarefa($conn, $data['id'], $data['estado']);
                    echo json_encode($result);
                    break;

                case 'delete':
                    $result = deleteTarefa($conn, $data['id']);
                    echo json_encode($result);
                    break;

                default:
                    echo json_encode(["error" => "Ação inválida"]);
            }
        } else {
            echo json_encode(["error" => "Dados insuficientes"]);
        }
        break;

    default:
        echo json_encode(["error" => "Método não suportado"]);
}

$conn->close();
?>